import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'node:fs';
import * as path from 'node:path';

const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('test-results', 'v12-phases');
fs.mkdirSync(OUT_DIR, { recursive: true });

const screens = process.argv.slice(2);
if (screens.length === 0) {
  screens.push('home');
}

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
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
    for (const screen of screens) {
      for (const vp of VIEWPORTS) {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.isMobile,
          hasTouch: vp.isMobile,
        });
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        page.on('console', (m) => {
          if (m.type() === 'error') errors.push(m.text());
        });

        await page.goto(`${BASE_URL}/?screen=${screen}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(() =>
          Promise.all(
            [...document.images].map((img) =>
              img.complete
                ? Promise.resolve()
                : new Promise((resolve) => {
                    img.addEventListener('load', resolve, { once: true });
                    img.addEventListener('error', resolve, { once: true });
                  }),
            ),
          ),
        );
        await page.waitForTimeout(450);

        const safeName = screen.replace(/[^a-zA-Z0-9-_]/g, '_');
        const outPath = path.join(OUT_DIR, `${safeName}-${vp.name}.png`);
        await page.screenshot({ path: outPath });

        const metrics = await page.evaluate(() => {
          const homeMain = document.querySelector('.device-screen__content--home');
          const mainContent = document.querySelector('.device-screen__content');
          const brokenImages = [...document.images].filter(
            (img) => img.src && img.naturalWidth === 0,
          ).length;
          return {
            overflowX: Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth),
            homeOverflowY: homeMain ? Math.round(homeMain.scrollHeight - homeMain.clientHeight) : null,
            scrollHeight: mainContent ? Math.round(mainContent.scrollHeight) : null,
            brokenImages,
          };
        });

        results.push({ screen, viewport: vp.name, errors: errors.length, ...metrics });
        await ctx.close();
      }
    }
    console.log(JSON.stringify({ ok: true, results }, null, 2));
  } finally {
    await browser.close();
  }
})();
