import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'node:fs';
import * as path from 'node:path';

const PHASE = process.argv[2] || 'before';
const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:5173';
const OUT_DIR = path.resolve('test-results', 'v13-home', PHASE);
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '375x812', width: 375, height: 812, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
];

const SCREENS = process.argv.slice(3);
const targets = SCREENS.length > 0 ? SCREENS : ['home'];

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

  const report = [];
  try {
    for (const screen of targets) {
      for (const vp of VIEWPORTS) {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.isMobile,
          hasTouch: vp.isMobile,
        });
        const page = await ctx.newPage();
        await page.goto(`${BASE_URL}/?screen=${screen}`, { waitUntil: 'load' });
        await page.waitForSelector('.device-screen:not([aria-busy="true"])', { timeout: 10000 });
        await page.evaluate(async () => {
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
        await page.waitForTimeout(300);

        const safeName = screen.replace(/[^a-zA-Z0-9-_]/g, '_');
        await page.screenshot({ path: path.join(OUT_DIR, `${safeName}-${vp.name}.png`) });

        const metrics = await page.evaluate(() => {
          const homeMain = document.querySelector('.device-screen__content--home');
          const nav = document.querySelector('.floating-nav');
          const overlay = document.querySelector('[data-continue-overlay]');
          const banner = document.querySelector('[aria-roledescription="carousel"]');
          const quickAccess = document.querySelector('[aria-label="Quick access"]');
          const recTrack = document.querySelector('[aria-label="Recommended track"]');
          const header = document.querySelector('main header');

          const rect = (el) => (el ? el.getBoundingClientRect() : null);
          const navR = rect(nav);
          const overlayR = rect(overlay);
          const recR = rect(recTrack);
          const bannerR = rect(banner);
          const qaR = rect(quickAccess);
          const hdrR = rect(header);

          const overlaps = (a, b) =>
            Boolean(a && b && a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom);

          const buttons = [...document.querySelectorAll('.device-screen button, .device-screen a')].map((b) => {
            const r = b.getBoundingClientRect();
            return {
              label: (b.getAttribute('aria-label') || b.textContent || '').trim().slice(0, 32),
              w: Math.round(r.width),
              h: Math.round(r.height),
            };
          }).filter((b) => b.w > 0 && b.h > 0);

          const smallTargets = buttons.filter((b) => b.h < 40 || b.w < 40);

          return {
            overflowX: Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth),
            homeOverflowY: homeMain ? Math.round(homeMain.scrollHeight - homeMain.clientHeight) : null,
            scrollHeight: homeMain ? Math.round(homeMain.scrollHeight) : null,
            clientHeight: homeMain ? Math.round(homeMain.clientHeight) : null,
            headerHeight: hdrR ? Math.round(hdrR.height) : null,
            bannerHeight: bannerR ? Math.round(bannerR.height) : null,
            quickAccessHeight: qaR ? Math.round(qaR.height) : null,
            recTrackBottom: recR ? Math.round(recR.bottom) : null,
            overlayTop: overlayR ? Math.round(overlayR.top) : null,
            overlayBottom: overlayR ? Math.round(overlayR.bottom) : null,
            navTop: navR ? Math.round(navR.top) : null,
            overlayOverlapsRec: overlaps(overlayR, recR),
            overlayOverlapsBanner: overlaps(overlayR, bannerR),
            overlayOverlapsQA: overlaps(overlayR, qaR),
            overlayOverlapsNav: overlaps(overlayR, navR),
            recOverlapsNav: overlaps(recR, navR),
            smallTargets,
          };
        });

        const rawMeasure = await page.evaluate(MEASURE_JS);
        const turtleneckMeasure = JSON.parse(rawMeasure);

        report.push({
          screen,
          viewport: vp.name,
          ...metrics,
          turtleneckIssues: {
            offscreen: turtleneckMeasure.issues.offscreen,
            clipped: turtleneckMeasure.issues.clipped,
            smallTarget: turtleneckMeasure.issues.smallTarget.filter((i) => !i.el.includes('Search')),
            smallTextInsideShell: turtleneckMeasure.issues.smallText,
            smallInput: turtleneckMeasure.issues.smallInput,
          },
        });
        await ctx.close();
      }
    }

    // Functional interactive tests at 390x844
    const fCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await fCtx.newPage();

    // 1. Carousel next slide + banner body clickability -> Event Details
    await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'load' });
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: 'Next event slide' }).click();
    await page.locator('h1', { hasText: 'Design Feedback Jam' }).waitFor({ state: 'visible', timeout: 5000 });
    const slide2TitleVisible = await page.locator('h1', { hasText: 'Design Feedback Jam' }).isVisible();
    await page.getByRole('button', { name: 'Previous event slide' }).click();
    await page.locator('h1', { hasText: 'Skillinf Build Sprint' }).waitFor({ state: 'visible', timeout: 5000 });
    await page.waitForTimeout(220);
    // Click the upper/right cover area of the banner (not the CTA button!) to verify whole-card clickability
    await page
      .getByRole('button', { name: /Open Skillinf Build Sprint event details/i })
      .click({ position: { x: 240, y: 76 } });
    await page.getByRole('heading', { name: 'Sample timeline' }).waitFor({ state: 'visible', timeout: 6000 });
    const openedEventFromBanner = await page.getByRole('heading', { name: 'Sample timeline' }).isVisible();

    // 2. Continue Learning Overlay: minimize -> capture -> expand -> dismiss -> empty state
    await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'load' });
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await page.locator('[data-continue-overlay="expanded"]').waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('button', { name: 'Minimize Continue Learning bar' }).click();
    await page.locator('[data-continue-overlay="minimized"]').waitFor({ state: 'visible', timeout: 5000 });
    const minimizedVisible = await page.locator('[data-continue-overlay="minimized"]').isVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(OUT_DIR, 'home-minimized-390x844.png') });
    await page.getByRole('button', { name: 'Expand Continue Learning bar' }).click();
    await page.locator('[data-continue-overlay="expanded"]').waitFor({ state: 'visible', timeout: 5000 });
    const expandedRestored = await page.locator('[data-continue-overlay="expanded"]').isVisible();

    // Expand straight into relevant Lesson Detail via Continue CTA
    await page.getByRole('button', { name: /Open UI\/UX Design lesson/i }).click();
    await page.getByRole('heading', { name: /Mobile Layout, Safe Areas/i }).waitFor({ state: 'visible', timeout: 6000 });
    const expandedIntoLesson = await page.getByRole('heading', { name: /Mobile Layout, Safe Areas/i }).isVisible();

    // Return to Home and dismiss for current session
    await page.getByRole('button', { name: 'Home' }).click();
    await page.locator('[data-continue-overlay="expanded"]').waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('button', { name: 'Dismiss Continue Learning reminder' }).click();
    await page.locator('[data-continue-overlay]').waitFor({ state: 'detached', timeout: 5000 });
    const dismissedHidden = (await page.locator('[data-continue-overlay]').count()) === 0;
    await page.screenshot({ path: path.join(OUT_DIR, 'home-dismissed-390x844.png') });

    // Restore from My Work
    await page.getByRole('button', { name: 'My Work' }).click();
    await page.getByRole('button', { name: /Show Continue Learning bar on Home/i }).waitFor({ state: 'visible', timeout: 6000 });
    await page.getByRole('button', { name: /Show Continue Learning bar on Home/i }).click();
    await page.getByRole('button', { name: 'Home' }).click();
    await page.locator('[data-continue-overlay="expanded"]').waitFor({ state: 'visible', timeout: 5000 });
    const restoredAfterDismiss = await page.locator('[data-continue-overlay="expanded"]').isVisible();

    // Navigate to Explore & confirm zero overlay on other tabs
    await page.getByRole('button', { name: 'Explore' }).click();
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await page.waitForTimeout(250);
    const overlayAbsentOnExplore = (await page.locator('[data-continue-overlay]').count()) === 0;

    // 3. Empty learning state verification
    await page.goto(`${BASE_URL}/?screen=home-empty-learning`, { waitUntil: 'load' });
    await page.waitForSelector('.device-screen:not([aria-busy="true"])');
    await page.waitForTimeout(250);
    const emptyNoOverlay = (await page.locator('[data-continue-overlay]').count()) === 0;
    const emptyNoDisabledContinue =
      (await page.locator('button[disabled]', { hasText: /Continue/i }).count()) === 0;
    const emptyNoProgressbar = (await page.locator('[role="progressbar"]').count()) === 0;

    await fCtx.close();

    const payload = {
      viewports: report,
      interactions: {
        slide2TitleVisible,
        openedEventFromBanner,
        minimizedVisible,
        expandedRestored,
        expandedIntoLesson,
        dismissedHidden,
        restoredAfterDismiss,
        overlayAbsentOnExplore,
        emptyNoOverlay,
        emptyNoDisabledContinue,
        emptyNoProgressbar,
      },
    };
    fs.writeFileSync(
      path.resolve('test-results', 'v13-home', `${PHASE}-audit.json`),
      JSON.stringify(payload, null, 2),
      'utf8',
    );
    console.log(JSON.stringify(payload, null, 2));
  } finally {
    await browser.close();
  }
})();
