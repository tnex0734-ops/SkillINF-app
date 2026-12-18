import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'node:fs';
import * as path from 'node:path';

const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('test-results', 'v12-final');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MATRIX_SCREENS = [
  'home',
  'internship-results',
  'lesson-detail',
  'profile',
  'certificates',
  'certificate-detail',
  'project-brief',
  'project-submission',
  'review-feedback',
  'internship-apply',
  'application-state',
  'infi-guide',
];

const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568, isMobile: true, checkHomeZeroScroll: false },
  { name: '360x800', width: 360, height: 800, isMobile: true, checkHomeZeroScroll: true },
  { name: '390x844', width: 390, height: 844, isMobile: true, checkHomeZeroScroll: true },
  { name: '412x915', width: 412, height: 915, isMobile: true, checkHomeZeroScroll: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: true, checkHomeZeroScroll: false },
  { name: '820x1180', width: 820, height: 1180, isMobile: true, checkHomeZeroScroll: false },
  { name: '1366x768', width: 1366, height: 768, isMobile: false, checkHomeZeroScroll: true },
  { name: '1440x900', width: 1440, height: 900, isMobile: false, checkHomeZeroScroll: true },
];

async function settlePage(page) {
  await page.waitForSelector('.device-screen:not([aria-busy="true"])', { timeout: 10000 });
  await page.evaluate(async () => {
    await Promise.allSettled([
      document.fonts.load('400 16px "Inter"'),
      document.fonts.load('600 16px "Inter"'),
      document.fonts.load('400 24px "Instrument Serif"'),
    ]);
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            }),
      ),
    );
  });
  await page.waitForTimeout(160);
}

async function main() {
  const executablePath =
    process.env.CHROME_EXE ||
    path.join(
      process.env.LOCALAPPDATA || '',
      'ms-playwright',
      'chromium-1255',
      'chrome-win64',
      'chrome.exe',
    );

  const browser = await chromium.launch({
    executablePath,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  const matrix = [];
  const journeys = {};
  const stress = {};

  try {
    // 1. 8-Viewport x 12-Screen Matrix
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      const page = await ctx.newPage();
      page.setDefaultTimeout(9000);
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
      });

      for (const screen of MATRIX_SCREENS) {
        errors.length = 0;
        await page.goto(`${BASE_URL}/?screen=${screen}`, { waitUntil: 'load' });
        await settlePage(page);

        const m = await page.evaluate(() => {
          const homeMain = document.querySelector('.device-screen__content--home');
          const brokenImages = [...document.images].filter(
            (img) => img.src && img.naturalWidth === 0,
          ).length;
          const loadedFaces = [...document.fonts].filter((f) => f.status === 'loaded');
          const hasInter =
            document.fonts.check('16px "Inter"') ||
            loadedFaces.some((f) => f.family.includes('Inter'));
          const hasSerif =
            document.fonts.check('24px "Instrument Serif"') ||
            loadedFaces.some((f) => f.family.includes('Instrument Serif'));
          return {
            overflowX: Math.round(
              document.documentElement.scrollWidth - document.documentElement.clientWidth,
            ),
            homeOverflowY: homeMain
              ? Math.round(homeMain.scrollHeight - homeMain.clientHeight)
              : null,
            brokenImages,
            fontsOk: hasInter && hasSerif,
          };
        });

        matrix.push({
          screen,
          viewport: vp.name,
          errors: errors.length,
          ...m,
          homeZeroScrollPass:
            screen === 'home' && vp.checkHomeZeroScroll ? m.homeOverflowY <= 0 : null,
        });
      }
      await ctx.close();
      console.log(`Matrix done: ${vp.name}`);
    }

    // 2. Six End-to-End Interactive V12 User Journeys (390x844 mobile touch emulation)
    const jCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await jCtx.newPage();
    page.setDefaultTimeout(9000);
    const journeyErrors = [];
    page.on('pageerror', (e) => journeyErrors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') journeyErrors.push(m.text());
    });

    // Journey 1: Home Event Banner Carousel -> Event Detail -> Toggle Closed Demo State
    await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'load' });
    await settlePage(page);
    await page.getByRole('button', { name: 'Next event slide' }).click();
    await page.waitForTimeout(260);
    await page.getByRole('button', { name: /View event|Register/i }).first().click();
    await page.getByRole('heading', { name: 'Sample timeline' }).waitFor({ state: 'visible' });
    const onEventDetail = await page.getByRole('heading', { name: 'Sample timeline' }).isVisible();
    await page.getByRole('button', { name: 'Closed' }).click();
    await page.waitForTimeout(150);
    const closedButtonVisible = await page.getByRole('button', { name: 'Registration closed' }).isVisible();
    await page.getByRole('button', { name: 'Open' }).click();
    await page.screenshot({ path: path.join(OUT_DIR, 'journey1-event-detail-390x844.png') });
    journeys.journey1_homeCarouselToEvent = {
      pass: onEventDetail && closedButtonVisible,
      onEventDetail,
      closedButtonVisible,
    };

    // Journey 2: Lesson Detail -> Self-Check -> Complete lesson
    await page.goto(`${BASE_URL}/?screen=lesson-detail`, { waitUntil: 'load' });
    await settlePage(page);
    await page.getByRole('heading', { name: /Mobile Layout, Safe Areas/i }).waitFor({ state: 'visible' });
    await page.locator('section[aria-label="Quick self-check"] button').nth(0).click();
    await page.getByRole('button', { name: /Complete & next lesson|Mark lesson complete/i }).click();
    const toastLoc = page.locator('[role="status"]', { hasText: /Lesson marked complete/i });
    await toastLoc.waitFor({ state: 'visible' });
    const hasCompletedToast = await toastLoc.isVisible();
    journeys.journey2_lessonComplete = { pass: hasCompletedToast };

    // Journey 3: Internship Detail (AI & ML) -> Track Apply -> Review -> Submit -> Application submitted / under review
    await page.goto(`${BASE_URL}/?screen=internship-detail&id=ai-ml-internship`, { waitUntil: 'load' });
    await settlePage(page);
    await page.getByRole('button', { name: /Apply for this track/i }).click();
    await page.getByRole('heading', { name: 'Track application' }).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Review application/i }).click();
    await page.locator('text=/Attach a resume|Resume needed/i').first().waitFor({ state: 'visible' });
    const resumeErrShown = await page.locator('text=/Attach a resume|Resume needed/i').first().isVisible();
    await page.getByRole('button', { name: /Use sample/i }).first().click();
    await page.waitForTimeout(420);
    await page.getByRole('radio', { name: 'Intermediate' }).click();
    await page.getByRole('button', { name: /Review application/i }).click();
    await page.getByRole('heading', { name: 'Check your details' }).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Submit application/i }).click();
    await page.getByRole('heading', { name: 'Application submitted' }).waitFor({ state: 'visible' });
    await page.waitForTimeout(220);
    const submittedHeadline = await page.getByRole('heading', { name: 'Application submitted' }).isVisible();
    const underReviewCopy = await page.locator('text=Your application is under review.').first().isVisible();
    await page.screenshot({ path: path.join(OUT_DIR, 'journey3-application-submitted-390x844.png') });
    journeys.journey3_trackApplication = {
      pass: resumeErrShown && submittedHeadline && underReviewCopy,
      resumeErrShown,
      submittedHeadline,
      underReviewCopy,
    };

    // Journey 4: Project Brief -> Submission (empty, invalid URL, sample upload, remove & reupload, submit -> Review Feedback Pending toggle)
    await page.goto(`${BASE_URL}/?screen=project-brief`, { waitUntil: 'load' });
    await settlePage(page);
    await page.getByRole('heading', { name: /Mobile Learning Workspace Flow/i }).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: /Submit project/i }).click();
    await page.locator('#proj-link').waitFor({ state: 'visible' });
    const startsEmptyNot100 = (await page.locator('[role="progressbar"]').count()) === 0;
    await page.fill('#proj-link', 'figma-bad-url');
    await page.getByRole('button', { name: /Submit for review/i }).click();
    await page.locator('#proj-link-error').waitFor({ state: 'visible' });
    const urlValidationShown = await page.locator('#proj-link-error').isVisible();
    await page.fill('#proj-link', 'https://www.figma.com/file/sample-v12-flow');
    await page.getByRole('button', { name: /Try sample PDF/i }).click();
    await page.locator('text=mobile-workspace-specs.pdf').waitFor({ state: 'visible' });
    const attachedVisible = await page.locator('text=mobile-workspace-specs.pdf').isVisible();
    await page.getByRole('button', { name: /Remove attached file/i }).click();
    await page.getByRole('button', { name: /Try sample PDF/i }).waitFor({ state: 'visible' });
    const removedToEmpty = await page.getByRole('button', { name: /Try sample PDF/i }).isVisible();
    await page.getByRole('button', { name: /Try sample PDF/i }).click();
    await page.locator('text=mobile-workspace-specs.pdf').waitFor({ state: 'visible' });
    await page.fill('#proj-reflection', 'Checked empty upload state, URL bounds, and safe bottom footer clearance.');
    await page.getByRole('button', { name: /Submit for review/i }).click();
    await page.getByRole('heading', { name: 'Project sent for review' }).waitFor({ state: 'visible' });
    const submissionDoneVisible = await page.getByRole('heading', { name: 'Project sent for review' }).isVisible();
    await page.screenshot({ path: path.join(OUT_DIR, 'journey4-submission-done-390x844.png') });
    await page.getByRole('button', { name: /View review feedback/i }).click();
    await page.getByRole('button', { name: 'Pending' }).waitFor({ state: 'visible' });
    await page.getByRole('button', { name: 'Pending' }).click();
    await page.getByRole('heading', { name: 'No feedback recorded yet' }).waitFor({ state: 'visible' });
    const pendingFeedbackShown = await page.getByRole('heading', { name: 'No feedback recorded yet' }).isVisible();
    journeys.journey4_briefSubmissionFeedback = {
      pass:
        startsEmptyNot100 &&
        urlValidationShown &&
        attachedVisible &&
        removedToEmpty &&
        submissionDoneVisible &&
        pendingFeedbackShown,
      startsEmptyNot100,
      urlValidationShown,
      attachedVisible,
      removedToEmpty,
      submissionDoneVisible,
      pendingFeedbackShown,
    };

    // Journey 5: Profile Skill Passport -> Certificates Wallet -> Certificate Detail
    await page.goto(`${BASE_URL}/?screen=profile`, { waitUntil: 'load' });
    await settlePage(page);
    const passportRegion = page.getByRole('region', { name: /Skill Passport review/i });
    await passportRegion.waitFor({ state: 'visible' });
    const flipButton = passportRegion.locator('[role="button"], button').first();
    const passportBtnVisible = (await flipButton.count()) > 0;
    const beforePressed = passportBtnVisible ? await flipButton.getAttribute('aria-pressed') : null;
    if (passportBtnVisible) {
      await flipButton.focus();
      await flipButton.press('Space');
      await page.waitForTimeout(650);
    }
    const afterPressed = passportBtnVisible ? await flipButton.getAttribute('aria-pressed') : null;
    const passportFlipsCleanly =
      beforePressed !== null && afterPressed !== null && beforePressed !== afterPressed;
    await page.screenshot({ path: path.join(OUT_DIR, 'journey5-passport-flipped-390x844.png') });

    await page.goto(`${BASE_URL}/?screen=certificates`, { waitUntil: 'load' });
    await settlePage(page);
    await page.getByRole('heading', { name: 'Earned certificates' }).waitFor({ state: 'visible' });
    const splitSections =
      (await page.getByRole('heading', { name: 'Earned certificates' }).isVisible()) &&
      (await page.getByRole('heading', { name: 'In progress' }).isVisible());
    await page.getByRole('button', { name: /View certificate/i }).first().click();
    await page.getByRole('heading', { name: /Certificate Detail/i }).waitFor({ state: 'visible' });
    await page.waitForTimeout(260);
    await page.screenshot({ path: path.join(OUT_DIR, 'journey5-certificate-detail-390x844.png') });
    const bodyTextCert = await page.locator('body').innerText();
    const certHasNoFakeCode = !bodyTextCert.includes('DEMO-SKL-2026');
    const certHasHonestHeading = await page.getByRole('heading', { name: /Certificate Detail/i }).isVisible();
    journeys.journey5_passportAndCertificates = {
      pass: passportBtnVisible && passportFlipsCleanly && splitSections && certHasNoFakeCode && certHasHonestHeading,
      passportBtnVisible,
      passportFlipsCleanly,
      splitSections,
      certHasNoFakeCode,
      certHasHonestHeading,
    };

    // Journey 6: Contextual Ask Infi Sheet -> Prompt -> Draft -> Expand -> Full Screen continuity -> Back
    await page.goto(`${BASE_URL}/?screen=internship-detail&id=ai-ml-internship`, { waitUntil: 'load' });
    await settlePage(page);
    await page.getByRole('button', { name: 'Open contextual Infi Guide' }).click();
    await page.locator('[role="dialog"]').waitFor({ state: 'visible' });
    const dialogVisible = await page.locator('[role="dialog"]').isVisible();
    await page.getByRole('button', { name: 'Explain this track scope' }).click();
    const contextualReplyLoc = page.locator('[role="dialog"]', { hasText: /AI & Machine Learning Track/i });
    await contextualReplyLoc.waitFor({ state: 'visible' });
    const contextualReplyShown = await contextualReplyLoc.isVisible();
    await page.locator('[role="dialog"] input[aria-label="Ask Infi Guide"]').fill('Should I bring Python notebooks?');
    await page.getByRole('button', { name: 'Expand Infi Guide to full screen' }).click();
    await page.getByRole('heading', { name: 'Infi Guide' }).waitFor({ state: 'visible' });
    const fullScreenMsgLoc = page.getByText(/AI & Machine Learning Track \(8 weeks/i).first();
    await fullScreenMsgLoc.waitFor({ state: 'visible' });
    const fullScreenPreservedMsg = await fullScreenMsgLoc.isVisible();
    const fullScreenPreservedDraft =
      (await page.locator('input[aria-label="Ask Infi Guide"]').inputValue()) ===
      'Should I bring Python notebooks?';
    await page.screenshot({ path: path.join(OUT_DIR, 'journey6-expanded-infi-390x844.png') });
    await page.getByRole('button', { name: /Close Infi Guide and go back/i }).click();
    await page.getByRole('heading', { name: 'AI & Machine Learning Track' }).waitFor({ state: 'visible' });
    const returnedToOrigin = await page.getByRole('heading', { name: 'AI & Machine Learning Track' }).isVisible();
    journeys.journey6_unifiedInfiContinuity = {
      pass:
        dialogVisible &&
        contextualReplyShown &&
        fullScreenPreservedMsg &&
        fullScreenPreservedDraft &&
        returnedToOrigin,
      dialogVisible,
      contextualReplyShown,
      fullScreenPreservedMsg,
      fullScreenPreservedDraft,
      returnedToOrigin,
    };

    // Record real runtime console/page errors before intentional network-abort fault injection
    journeys.journeyErrors = journeyErrors.length;
    journeys.journeyErrorMessages = journeyErrors.slice(0, 5);

    // 3. Break-UI Long URL & Aborted Asset Stress Check at 360x800
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(`${BASE_URL}/?screen=project-submission`, { waitUntil: 'load' });
    await settlePage(page);
    await page.fill(
      '#proj-link',
      'https://very-long-university-portal.example.edu/student/arjun-sharma/skillinf-cohort-2026/week-2-responsive-design-system-deliverable-final-v3',
    );
    await page.fill('#proj-reflection', 'Testing unbroken long URL containment inside 360px container bounds.');
    await page.waitForTimeout(150);
    stress.longUrl360OverflowX = await page.evaluate(() =>
      Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth),
    );

    await page.route('**/assets/cards/**', (r) => r.abort());
    await page.goto(`${BASE_URL}/?screen=internship-results`, { waitUntil: 'load' });
    await settlePage(page);
    await page.locator('[data-card-media-fallback="true"]').first().waitFor({ state: 'visible' });
    stress.abortedCardImgFallback = await page.evaluate(() => ({
      overflowX: Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth),
      fallbackShown: Boolean(document.querySelector('[data-card-media-fallback="true"]')),
    }));
    await page.unroute('**/assets/cards/**');

    await jCtx.close();
  } finally {
    await browser.close();
  }

  const matrixFailures = matrix.filter(
    (r) =>
      r.errors > 0 ||
      r.overflowX > 0 ||
      r.brokenImages > 0 ||
      !r.fontsOk ||
      r.homeZeroScrollPass === false,
  );

  const summary = {
    matrixTotalChecks: matrix.length,
    matrixFailureCount: matrixFailures.length,
    matrixFailures,
    journeys,
    stress,
  };

  fs.writeFileSync(path.join(OUT_DIR, 'v12-qa-summary.json'), JSON.stringify({ ...summary, matrix }, null, 2));
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
