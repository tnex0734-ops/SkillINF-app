import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'node:fs';
import * as path from 'node:path';

const PHASE = process.argv[2] || 'after';
const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('test-results', 'v15-home', PHASE);
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568, isMobile: true },
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: true },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
];

const MEASURE_JS = fs.readFileSync(
  path.resolve('.agents', 'skills', 'turtleneck-ui', 'scripts', 'measure.js'),
  'utf8',
);

const FORBIDDEN_HOME_TEXT = [
  'Workshops',
  'Hybrid',
  'Sample',
  'Demo',
  'Seats open',
  'Continue learning',
  'Good morning',
];

async function settleImagesAndFonts(page) {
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
}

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
        await settleImagesAndFonts(page);
        await page.waitForTimeout(300);

        await page.screenshot({ path: path.join(OUT_DIR, `${screen}-${vp.name}.png`) });

        const metrics = await page.evaluate(
          ({ measureSrc, forbiddenText }) => {
            const parsed = JSON.parse(eval(measureSrc));
            const issues = parsed.issues || {};
            const screenEl = document.querySelector('.device-screen');
            const home = document.querySelector('.device-screen__content--home');
            const header = document.querySelector('.device-screen header');
            const headerLogo = header?.querySelector('img');
            const track = document.querySelector('[data-event-carousel-track]');
            const slideEls = [...document.querySelectorAll('[data-event-banner-id]')];
            const firstSlide = slideEls[0];
            const qa = document.querySelector('[aria-label="Quick access"]');
            const rec = document.querySelector('[aria-label="Recommended track"]');
            const exploreMore = document.querySelector('[aria-label="Explore more"]');
            const ov = document.querySelector('[data-continue-overlay]');
            const nav = document.querySelector('.floating-nav');

            const rect = (el) => (el ? el.getBoundingClientRect() : null);
            const hR = rect(header);
            const lR = rect(headerLogo);
            const tR = rect(track);
            const bR = rect(firstSlide);
            const qR = rect(qa);
            const rR = rect(rec);
            const eR = rect(exploreMore);
            const oR = rect(ov);
            const nR = rect(nav);

            const overlaps = (a, b) =>
              Boolean(
                a && b && a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom,
              );

            const homeScreenText = screenEl ? screenEl.innerText.replace(/\s+/g, ' ').trim() : '';
            const foundForbidden = forbiddenText.filter((term) => homeScreenText.includes(term));

            const registerButtonsOnHome = [...document.querySelectorAll('.device-screen button')].filter(
              (btn) => /\bregister\b/i.test(btn.textContent || ''),
            ).length;

            const hasArrowOrDotControl = Boolean(
              document
                .querySelector('section[aria-label^="Featured upcoming event"]')
                ?.querySelector(
                  'button[aria-label*="slide" i], button[aria-label*="Previous" i], button[aria-label*="Next" i]',
                ),
            );

            const slideDiagnostics = slideEls.map((el) => {
              const r = el.getBoundingClientRect();
              const img = el.querySelector('img');
              return {
                id: el.getAttribute('data-event-banner-id'),
                width: Math.round(r.width),
                height: Math.round(r.height),
                naturalWidth: img ? img.naturalWidth : 0,
                text: el.innerText.replace(/\s+/g, ' ').trim(),
              };
            });

            const qaLabelsClipped = [...document.querySelectorAll('.si-qa-label')]
              .filter((el) => el.scrollWidth > el.clientWidth + 1)
              .map((el) => el.textContent?.trim());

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

            const brokenImages = [...document.images]
              .filter((img) => img.naturalWidth === 0)
              .map((img) => img.getAttribute('src'));

            return {
              overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
              homeScrollHeight: home ? Math.round(home.scrollHeight) : null,
              homeClientHeight: home ? Math.round(home.clientHeight) : null,
              homeOverflowY: home ? Math.max(0, Math.round(home.scrollHeight - home.clientHeight)) : 0,
              computedPaddingBottom: home ? getComputedStyle(home).paddingBottom : null,
              computedGap: home ? getComputedStyle(home).rowGap : null,
              headerHeight: hR ? Math.round(hR.height) : null,
              logoHeight: lR ? Math.round(lR.height) : null,
              logoCenteredDeltaPx:
                hR && lR ? Math.round(Math.abs((lR.left + lR.right) / 2 - (hR.left + hR.right) / 2)) : null,
              carouselTrackHeight: tR ? Math.round(tR.height) : null,
              bannerHeight: bR ? Math.round(bR.height) : null,
              slideCount: slideEls.length,
              slides: slideDiagnostics,
              hasArrowOrDotControl,
              registerButtonsOnHome,
              foundForbidden,
              hasProgressbar: document.querySelectorAll('[role="progressbar"]').length > 0,
              hasPercentSignOnOverlay: ov ? /%/.test(ov.innerText) : false,
              hasCloseButtonOnOverlay: ov
                ? ov.querySelectorAll('button[aria-label*="dismiss" i], button[aria-label*="close" i]').length > 0
                : false,
              overlayHeight: oR ? Math.round(oR.height) : null,
              overlayText: ov ? ov.innerText.replace(/\s+/g, ' ').trim() : null,
              overlayOverlapsRec: overlaps(oR, rR),
              overlayOverlapsQA: overlaps(oR, qR),
              overlayOverlapsBanner: overlaps(oR, bR),
              overlayOverlapsNav: overlaps(oR, nR),
              recOverlapsNav: overlaps(rR, nR),
              exploreMorePresent: Boolean(exploreMore),
              exploreMoreButtons: exploreMore
                ? [...exploreMore.querySelectorAll('button')].map((b) =>
                    (b.innerText || '').replace(/\s+/g, ' ').trim(),
                  )
                : [],
              exploreMoreOverlapsNav: overlaps(eR, nR),
              bottomVoidPx: nR
                ? Math.round(nR.top - (eR ? eR.bottom : rR ? rR.bottom : 0))
                : null,
              dockTruncated: ov
                ? (() => {
                    const span = ov.querySelector('button span.truncate');
                    return span ? span.scrollWidth > span.clientWidth + 1 : false;
                  })()
                : false,
              exploreMoreSubtitlesTruncated: exploreMore
                ? [...exploreMore.querySelectorAll('span.truncate')].some(
                    (el) => el.scrollWidth > el.clientWidth + 1,
                  )
                : false,
              qaLabelsClipped,
              brokenImages,
              smallTargetsInside,
              clippedInDevice: (issues.clipped || []).filter(
                (x) => !x.el.includes('Desktop preview switcher'),
              ),
              fontsLoaded: {
                serif: document.fonts.check('16px "Instrument Serif"'),
                inter: document.fonts.check('14px "Inter"'),
              },
            };
          },
          { measureSrc: MEASURE_JS, forbiddenText: FORBIDDEN_HOME_TEXT },
        );

        viewports.push({ screen, viewport: vp.name, ...metrics });
        await ctx.close();
      }
    }

    // Functional & interactive journeys at 390x844
    const fCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await fCtx.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`interaction@390x844: ${msg.text()}`);
    });

    // 1. Carousel slide 1 -> horizontal drag / keyboard ArrowRight -> slide 2 -> slide 3 -> back
    await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'load' });
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await settleImagesAndFonts(page);
    await page.waitForTimeout(250);

    const slide1Default = await page
      .locator('[data-event-banner-id="evt-ai-weekend"]')
      .isVisible();

    const carouselSection = page.locator('section[aria-roledescription="carousel"]');
    await carouselSection.focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(550);
    const activeSlideAfterArrow1 = await page.evaluate(() => {
      const track = document.querySelector('[data-event-carousel-track]');
      if (!track) return -1;
      return Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    });
    await page.evaluate(() => (document.activeElement instanceof HTMLElement ? document.activeElement.blur() : undefined));
    await page.screenshot({ path: path.join(OUT_DIR, 'home-slide2-390x844.png') });

    await carouselSection.focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(550);
    const activeSlideAfterArrow2 = await page.evaluate(() => {
      const track = document.querySelector('[data-event-carousel-track]');
      if (!track) return -1;
      return Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    });
    await page.evaluate(() => (document.activeElement instanceof HTMLElement ? document.activeElement.blur() : undefined));
    await page.screenshot({ path: path.join(OUT_DIR, 'home-slide3-390x844.png') });

    await carouselSection.focus();
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(500);
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(500);
    const backToSlide0 = await page.evaluate(() => {
      const track = document.querySelector('[data-event-carousel-track]');
      if (!track) return -1;
      return Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    });

    // Mouse drag test on desktop-like swipe inside track
    const trackBox = await page.locator('[data-event-carousel-track]').boundingBox();
    if (!trackBox) throw new Error('Track missing boundingBox');
    await page.mouse.move(trackBox.x + trackBox.width * 0.8, trackBox.y + trackBox.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(trackBox.x + trackBox.width * 0.2, trackBox.y + trackBox.height * 0.5, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(550);
    const activeSlideAfterDrag = await page.evaluate(() => {
      const track = document.querySelector('[data-event-carousel-track]');
      if (!track) return -1;
      return Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    });
    // Drag back to 0 then click first banner to open Event Detail
    await carouselSection.focus();
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(450);

    await page.getByRole('button', { name: /Open AI Project Weekend event details/i }).click();
    await page.getByRole('heading', { name: 'Sample timeline' }).waitFor({ state: 'visible', timeout: 6000 });
    const bannerOpensDetail = await page.getByRole('heading', { name: 'Sample timeline' }).isVisible();

    // 2. Continue dock left button -> My Work; Continue CTA -> Lesson Detail
    await page.getByRole('button', { name: 'Home' }).click();
    await page.getByRole('button', { name: /Open workspace for UI\/UX Design/i }).click();
    await page.getByRole('heading', { name: 'Current workspace' }).waitFor({ state: 'visible', timeout: 6000 });
    const dockBodyOpensMyWork = await page.getByRole('heading', { name: 'Current workspace' }).isVisible();

    await page.getByRole('button', { name: 'Home' }).click();
    await page.locator('[data-continue-overlay="visible"] button', { hasText: /^Continue$/ }).click();
    await page.getByRole('heading', { name: /Mobile Layout, Safe Areas/i }).waitFor({ state: 'visible', timeout: 6000 });
    const dockContinueOpensLesson = await page
      .getByRole('heading', { name: /Mobile Layout, Safe Areas/i })
      .isVisible();

    // 3. Dock absent on non-Home tabs
    await page.getByRole('button', { name: 'Explore' }).click();
    await page.waitForTimeout(250);
    const dockAbsentExplore = (await page.locator('[data-continue-overlay]').count()) === 0;

    // 4. Empty state Explore more navigation
    await page.goto(`${BASE_URL}/?screen=home-empty-learning`, { waitUntil: 'load' });
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await settleImagesAndFonts(page);
    await page.getByRole('button', { name: /Browse all tracks/i }).click();
    await page.getByRole('heading', { name: 'Internship tracks' }).waitFor({ state: 'visible', timeout: 6000 });
    const exploreTracksNav = await page.getByRole('heading', { name: 'Internship tracks' }).isVisible();

    await page.getByRole('button', { name: 'Home' }).click();
    await page.getByRole('button', { name: /Explore projects/i }).click();
    await page.getByRole('heading', { name: 'Project brief' }).waitFor({ state: 'visible', timeout: 6000 });
    const exploreProjectsNav = await page.getByRole('heading', { name: 'Project brief' }).isVisible();

    await fCtx.close();

    const payload = {
      consoleErrors,
      viewports,
      interactions: {
        slide1Default,
        activeSlideAfterArrow1,
        activeSlideAfterArrow2,
        backToSlide0,
        activeSlideAfterDrag,
        bannerOpensDetail,
        dockBodyOpensMyWork,
        dockContinueOpensLesson,
        dockAbsentExplore,
        exploreTracksNav,
        exploreProjectsNav,
      },
    };

    const jsonOut = path.resolve('test-results', 'v15-home', `report-${PHASE}.json`);
    fs.writeFileSync(jsonOut, JSON.stringify(payload, null, 2), 'utf8');
    console.log(JSON.stringify(payload, null, 2));
  } finally {
    await browser.close();
  }
})();
