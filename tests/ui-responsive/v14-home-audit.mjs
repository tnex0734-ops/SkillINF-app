import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'node:fs';
import * as path from 'node:path';

const PHASE = process.argv[2] || 'after';
const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('test-results', 'v14-home', PHASE);
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '320x720', width: 320, height: 720, isMobile: true },
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
];

const MEASURE_JS = fs.readFileSync(
  path.resolve('.agents', 'skills', 'turtleneck-ui', 'scripts', 'measure.js'),
  'utf8',
);

(async () => {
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

  const viewports = [];
  const consoleErrors = [];

  try {
    for (const screen of ['home', 'home-empty-learning']) {
      for (const vp of VIEWPORTS) {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.isMobile,
          hasTouch: vp.isMobile,
        });
        const page = await ctx.newPage();
        page.on('console', (msg) => {
          if (msg.type() === 'error') consoleErrors.push(`${screen}@${vp.name}: ${msg.text()}`);
        });
        page.on('pageerror', (err) => consoleErrors.push(`${screen}@${vp.name}: ${err.message}`));

        await page.goto(`${BASE_URL}/?screen=${screen}`, { waitUntil: 'load' });
        await page.waitForSelector('.device-screen:not([aria-busy="true"])', { timeout: 10000 });
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((img) =>
              (img.complete
                ? Promise.resolve()
                : new Promise((resolve) => {
                    img.addEventListener('load', resolve, { once: true });
                    img.addEventListener('error', resolve, { once: true });
                  })
              ).then(() => (typeof img.decode === 'function' ? img.decode().catch(() => {}) : undefined)),
            ),
          );
        });
        await page.waitForTimeout(300);

        await page.screenshot({ path: path.join(OUT_DIR, `${screen}-${vp.name}.png`) });

        const m = await page.evaluate((measureSrc) => {
          const parsed = JSON.parse(eval(measureSrc));
          const issues = parsed.issues || {};
          const home = document.querySelector('.device-screen__content--home');
          const banner = document.querySelector('article[data-event-banner-id]');
          const bannerImg = banner?.querySelector('img');
          const qa = document.querySelector('[aria-label="Quick access"]');
          const rec = document.querySelector('[aria-label="Recommended track"]');
          const ov = document.querySelector('[data-continue-overlay]');
          const nav = document.querySelector('.floating-nav');

          const rect = (el) => (el ? el.getBoundingClientRect() : null);
          const bR = rect(banner);
          const qR = rect(qa);
          const rR = rect(rec);
          const oR = rect(ov);
          const nR = rect(nav);

          const overlaps = (a, b) =>
            Boolean(a && b && a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom);

          const hasArrowOrDotControl = Boolean(
            banner?.closest('section')?.querySelector(
              'button[aria-label*="slide" i], [aria-label*="Previous" i], [aria-label*="Next" i]',
            ),
          );

          const brokenImages = [...document.images]
            .filter((img) => img.naturalWidth === 0)
            .map((img) => img.getAttribute('src'));

          const smallTargetsInside = [...document.querySelectorAll('.device-screen button, .device-screen a')]
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
            })
            .map((el) => {
              const r = el.getBoundingClientRect();
              return {
                label: (el.getAttribute('aria-label') || el.textContent || '').trim(),
                w: Math.round(r.width),
                h: Math.round(r.height),
              };
            });

          return {
            overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            homeScrollHeight: home ? Math.round(home.scrollHeight) : null,
            homeClientHeight: home ? Math.round(home.clientHeight) : null,
            homeOverflowY: home ? Math.max(0, Math.round(home.scrollHeight - home.clientHeight)) : 0,
            computedPaddingBottom: home ? getComputedStyle(home).paddingBottom : null,
            computedGap: home ? getComputedStyle(home).rowGap : null,
            bannerId: banner?.getAttribute('data-event-banner-id') ?? null,
            bannerHeight: bR ? Math.round(bR.height) : null,
            bannerImageNaturalWidth: bannerImg ? bannerImg.naturalWidth : 0,
            hasArrowOrDotControl,
            recBottom: rR ? Math.round(rR.bottom) : null,
            overlayHeight: oR ? Math.round(oR.height) : null,
            overlayTop: oR ? Math.round(oR.top) : null,
            overlayBottom: oR ? Math.round(oR.bottom) : null,
            navTop: nR ? Math.round(nR.top) : null,
            overlayOverlapsRec: overlaps(oR, rR),
            overlayOverlapsBanner: overlaps(oR, bR),
            overlayOverlapsQA: overlaps(oR, qR),
            overlayOverlapsNav: overlaps(oR, nR),
            recOverlapsNav: overlaps(rR, nR),
            brokenImages,
            smallTargetsInside,
            clippedInDevice: (issues.clipped || []).filter((x) => !x.el.includes('Desktop preview switcher')),
            fontsLoaded: {
              serif: document.fonts.check('16px "Instrument Serif"'),
              inter: document.fonts.check('14px "Inter"'),
            },
          };
        }, MEASURE_JS);

        viewports.push({ screen, viewport: vp.name, ...m });
        await ctx.close();
      }
    }

    // Functional & interaction journeys at primary 390x844
    const fCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await fCtx.newPage();

    // 1. Default event banner is AI Project Weekend; horizontal drag switches to Skillinf Build Sprint; ArrowLeft returns
    await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'load' });
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await page.waitForTimeout(250);
    const aiProjectWeekendDefault = await page.locator('h1', { hasText: 'AI Project Weekend' }).isVisible();

    const bannerBox = await page.locator('section[aria-roledescription="carousel"]').boundingBox();
    if (!bannerBox) throw new Error('Carousel missing boundingBox');
    await page.mouse.move(bannerBox.x + bannerBox.width * 0.78, bannerBox.y + bannerBox.height * 0.4);
    await page.mouse.down();
    await page.mouse.move(bannerBox.x + bannerBox.width * 0.18, bannerBox.y + bannerBox.height * 0.4, { steps: 10 });
    await page.mouse.up();
    await page.locator('h1', { hasText: 'Skillinf Build Sprint' }).waitFor({ state: 'visible', timeout: 5000 });
    const swipeToSlide2 = await page.locator('h1', { hasText: 'Skillinf Build Sprint' }).isVisible();
    await page.screenshot({ path: path.join(OUT_DIR, 'home-swiped-slide2-390x844.png') });

    // Keyboard ArrowLeft switches cleanly back without visible arrow buttons
    await page.locator('section[aria-roledescription="carousel"]').focus();
    await page.keyboard.press('ArrowLeft');
    await page.locator('h1', { hasText: 'AI Project Weekend' }).waitFor({ state: 'visible', timeout: 5000 });
    const keyboardArrowBack = await page.locator('h1', { hasText: 'AI Project Weekend' }).isVisible();

    // 2. Banner surface opens Event Detail top
    await page
      .getByRole('button', { name: /Open AI Project Weekend event details/i })
      .click({ position: { x: 250, y: 74 } });
    await page.getByRole('heading', { name: 'Sample timeline' }).waitFor({ state: 'visible', timeout: 6000 });
    const bannerBodyOpensDetail = await page.getByRole('heading', { name: 'Sample timeline' }).isVisible();

    // 3. Banner CTA "Register" opens Event Detail focused on Register button
    await page.getByRole('button', { name: 'Home' }).click();
    await page.locator('h1', { hasText: 'AI Project Weekend' }).waitFor({ state: 'visible', timeout: 5000 });
    await page.locator('article[data-event-banner-id="evt-ai-weekend"] button', { hasText: /Register/i }).click();
    await page.locator('#event-register-action button').first().waitFor({ state: 'visible', timeout: 6000 });
    await page.waitForTimeout(250);
    const bannerCtaOpensRegister = await page.locator('#event-register-action button').first().evaluate(
      (el) => document.activeElement === el,
    );

    // 4. Recommended Track "View all" navigates to Internship Results
    await page.getByRole('button', { name: 'Home' }).click();
    await page.getByRole('button', { name: /View all/i }).click();
    await page.getByRole('heading', { name: 'Internship tracks' }).waitFor({ state: 'visible', timeout: 6000 });
    const viewAllOpensTracks = await page.getByRole('heading', { name: 'Internship tracks' }).isVisible();

    // 5. Continue Learning dock: body opens My Work, Continue opens Lesson, completing lesson updates live %
    await page.getByRole('button', { name: 'Home' }).click();
    await page.getByRole('button', { name: /Open learning workspace for UI\/UX Design/i }).click();
    await page.getByRole('heading', { name: 'Current workspace' }).waitFor({ state: 'visible', timeout: 6000 });
    const dockBodyOpensMyWork = await page.getByRole('heading', { name: 'Current workspace' }).isVisible();

    await page.getByRole('button', { name: 'Home' }).click();
    await page.locator('[data-continue-overlay="visible"] button', { hasText: /^Continue$/ }).click();
    await page.getByRole('heading', { name: /Mobile Layout, Safe Areas/i }).waitFor({ state: 'visible', timeout: 6000 });
    const dockContinueOpensLesson = await page.getByRole('heading', { name: /Mobile Layout, Safe Areas/i }).isVisible();

    // Complete lesson and confirm live progress updates from 33% -> 67% on Home
    await page.getByRole('button', { name: /Complete & next lesson|Mark lesson complete/i }).click();
    await page.getByRole('button', { name: 'Home' }).click();
    await page.locator('[data-continue-overlay="visible"]').waitFor({ state: 'visible', timeout: 5000 });
    const liveProgressUpdated = await page.locator('[data-continue-overlay="visible"]', { hasText: '67%' }).isVisible();
    await page.screenshot({ path: path.join(OUT_DIR, 'home-updated-progress-390x844.png') });

    // 6. Dismiss dock reclaims bottom padding; restore from My Work brings it back; absent on Explore
    await page.getByRole('button', { name: /Dismiss Continue learning shortcut/i }).click();
    await page.locator('[data-continue-overlay]').waitFor({ state: 'detached', timeout: 5000 });
    const dismissedPadding = await page.evaluate(() => {
      const home = document.querySelector('.device-screen__content--home');
      return home ? getComputedStyle(home).paddingBottom : null;
    });
    const dismissedHidden = (await page.locator('[data-continue-overlay]').count()) === 0;
    await page.screenshot({ path: path.join(OUT_DIR, 'home-dismissed-390x844.png') });

    await page.getByRole('button', { name: 'My Work' }).click();
    await page.getByRole('button', { name: /Show Continue Learning bar on Home/i }).click();
    await page.getByRole('button', { name: 'Home' }).click();
    await page.locator('[data-continue-overlay="visible"]').waitFor({ state: 'visible', timeout: 5000 });
    const restoredAfterDismiss = await page.locator('[data-continue-overlay="visible"]').isVisible();

    await page.getByRole('button', { name: 'Explore' }).click();
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await page.waitForTimeout(200);
    const overlayAbsentOnExplore = (await page.locator('[data-continue-overlay]').count()) === 0;

    // 7. No Active Learning state clean check
    await page.goto(`${BASE_URL}/?screen=home-empty-learning`, { waitUntil: 'load' });
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await page.waitForTimeout(250);
    const emptyNoOverlay = (await page.locator('[data-continue-overlay]').count()) === 0;
    const emptyNoDisabledContinue =
      (await page.locator('button[disabled]', { hasText: /Continue/i }).count()) === 0;
    const emptyNoProgressbar = (await page.locator('[role="progressbar"]').count()) === 0;
    const emptyPadding = await page.evaluate(() => {
      const home = document.querySelector('.device-screen__content--home');
      return home ? getComputedStyle(home).paddingBottom : null;
    });

    await fCtx.close();

    const payload = {
      consoleErrors,
      viewports,
      interactions: {
        aiProjectWeekendDefault,
        swipeToSlide2,
        keyboardArrowBack,
        bannerBodyOpensDetail,
        bannerCtaOpensRegister,
        viewAllOpensTracks,
        dockBodyOpensMyWork,
        dockContinueOpensLesson,
        liveProgressUpdated,
        dismissedHidden,
        dismissedPadding,
        restoredAfterDismiss,
        overlayAbsentOnExplore,
        emptyNoOverlay,
        emptyNoDisabledContinue,
        emptyNoProgressbar,
        emptyPadding,
      },
    };

    const jsonOut = path.resolve('test-results', 'v14-home', `report-${PHASE}.json`);
    fs.writeFileSync(jsonOut, JSON.stringify(payload, null, 2), 'utf8');
    console.log(JSON.stringify(payload, null, 2));
  } finally {
    await browser.close();
  }
})();
