import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as path from 'node:path';

const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:4173';
const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
];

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

  const results = [];

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      const page = await context.newPage();

      // 1. Stress Home with longer copy & badge counts
      await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const homeStress = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        if (h1) h1.textContent = 'Good morning, Alexandru.';
        const activeTitle = document.querySelector('section[aria-label="Current learning track"] h2');
        if (activeTitle) {
          activeTitle.textContent = 'Mobile Layout, Safe Areas & Adaptive Touch Targets';
        }
        const eyebrow = document.querySelector('.si-active-eyebrow');
        return {
          overflowX: Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth),
          eyebrowTruncated: eyebrow ? eyebrow.scrollWidth > eyebrow.clientWidth + 1 : false,
        };
      });

      // 2. Stress Internship Tracks with long titles + real aborted image request fallback
      await page.route('**/assets/cards/**', (route) => route.abort());
      await page.goto(`${BASE_URL}/?screen=internship-results`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      const tracksStress = await page.evaluate(() => {
        const savedCount = document.querySelector('button[aria-pressed] span');
        if (savedCount) savedCount.textContent = '99+';
        const firstHeading = document.querySelector('.si-card-surface h3');
        if (firstHeading) {
          firstHeading.textContent =
            'Distributed Product Systems & Accessibility Interface Engineering Track';
        }
        return {
          overflowX: Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth),
          fallbackActivated: Boolean(document.querySelector('[data-card-media-fallback="true"]')),
        };
      });
      await page.unroute('**/assets/cards/**');

      // 3. Stress My Work
      await page.goto(`${BASE_URL}/?screen=my-work`, { waitUntil: 'networkidle' });
      const myWorkStress = await page.evaluate(() => {
        const wsEyebrow = [...document.querySelectorAll('p')].find((p) =>
          p.textContent?.includes('ACTIVE WORKSPACE'),
        );
        const wsTitle = document.querySelector('.si-card-featured h3');
        if (wsTitle) {
          wsTitle.textContent =
            'Interactive Design Systems, Tokens & Cross-Device Mobile Hierarchy';
        }
        const taskLabels = [...document.querySelectorAll('button span')];
        if (taskLabels[0]) {
          taskLabels[0].textContent =
            'Complete cross-device safe-area verification and keyboard accessibility check';
        }
        return {
          overflowX: Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth),
          wsEyebrowHeight: wsEyebrow ? Math.round(wsEyebrow.getBoundingClientRect().height) : null,
          wsEyebrowSingleLine: wsEyebrow ? wsEyebrow.getBoundingClientRect().height <= 22 : false,
        };
      });

      results.push({ viewport: vp.name, homeStress, tracksStress, myWorkStress });
      await context.close();
    }

    console.log(JSON.stringify({ ok: true, results }, null, 2));
  } finally {
    await browser.close();
  }
})();
