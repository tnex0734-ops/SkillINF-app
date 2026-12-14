import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'fs';
import * as path from 'path';

const BASE_URL = 'http://127.0.0.1:5176';
const OUT_DIR = path.resolve('test-results', 'cards-v9');
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: false },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
  { name: '1440x900', width: 1440, height: 900, isMobile: false },
];

const CARD_SCREENS = ['home', 'explore', 'events', 'my-work', 'certificates'];

(async () => {
  const executablePath =
    process.env.CHROME_EXE ||
    path.join(process.env.LOCALAPPDATA || '', 'ms-playwright', 'chromium-1255', 'chrome-win64', 'chrome.exe');

  const browser = await chromium.launch({
    executablePath,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  const summary = [];

  try {
    // 1. Capture updated Home & Explore screenshots across mobile/desktop + check zero Home vertical overflow & truncation
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      for (const screen of CARD_SCREENS) {
        await page.goto(`${BASE_URL}/?screen=${screen}`, { waitUntil: 'networkidle' });
        await page.waitForSelector('main.device-screen, main.device-screen__content, main', {
          timeout: 8000,
        });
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
        await page.waitForTimeout(300);

        if (screen === 'home' || (screen === 'explore' && ['390x844', '1366x768'].includes(vp.name))) {
          await page.screenshot({ path: path.join(OUT_DIR, `${screen}_${vp.name}.png`) });
        }

        const diag = await page.evaluate((s) => {
          const docOverflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
          const mainEl = document.querySelector('main.device-screen');
          const homeOverflowY =
            s === 'home' && mainEl ? Math.max(0, Math.round(mainEl.scrollHeight - mainEl.clientHeight)) : 0;

          const imgs = [...document.querySelectorAll('img')];
          const brokenImgs = imgs
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.getAttribute('src'));

          // Check whether any h3 inside Home cards got horizontally ellipsized
          const homeEllipsized =
            s === 'home'
              ? [...document.querySelectorAll('main h3, main p')]
                  .filter((el) => {
                    const cs = getComputedStyle(el);
                    return cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1;
                  })
                  .map((el) => ({
                    text: el.textContent?.trim(),
                    scrollW: el.scrollWidth,
                    clientW: el.clientWidth,
                  }))
              : [];

          return { docOverflowX, homeOverflowY, brokenImgs, imgCount: imgs.length, homeEllipsized };
        }, screen);

        summary.push({
          viewport: vp.name,
          screen,
          errors: errors.length,
          ...diag,
        });
      }

      await ctx.close();
    }

    // 2. @break-ui Stress Verification on 360x800 & 390x844
    const breakCtx = await browser.newContext({
      viewport: { width: 360, height: 800 },
      isMobile: true,
      hasTouch: true,
    });
    const breakPage = await breakCtx.newPage();
    await breakPage.goto(`${BASE_URL}/?screen=explore`, { waitUntil: 'networkidle' });
    await breakPage.waitForTimeout(450);

    // Inject worst-case long text + simulate broken image error on FeaturedOpportunityCard media
    const breakReport = await breakPage.evaluate(() => {
      const h2 = document.querySelector('main section[aria-label="Featured programme"] h2');
      if (h2) {
        h2.textContent =
          'Extended Full-Stack TypeScript Architecture & Cross-Platform Accessibility Research Track';
      }
      const featuredImg = document.querySelector('main section[aria-label="Featured programme"] img');
      if (featuredImg) {
        featuredImg.setAttribute('src', '/assets/cards/nonexistent-test-fallback.webp');
      }
      const h3s = [...document.querySelectorAll('main section[aria-label="Internship programmes"] h3')];
      if (h3s[0]) {
        h3s[0].textContent =
          'Distributed Systems & Cloud Security Engineering Track — Extended Stress Label';
      }
      return { updatedHeading: h2?.textContent || '', hasHeading: Boolean(h2), cardCount: h3s.length };
    });
    await breakPage.waitForTimeout(450);
    await breakPage.screenshot({ path: path.join(OUT_DIR, 'break-ui_stress_360x800.png') });

    const breakAfter = await breakPage.evaluate(() => {
      const fallbackShown = Boolean(document.querySelector('[data-card-media-fallback="true"]'));
      const overflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      return { fallbackShown, overflowX };
    });
    await breakCtx.close();

    console.log(JSON.stringify({ summary, breakReport, breakAfter }, null, 2));
  } finally {
    await browser.close();
  }
})();
