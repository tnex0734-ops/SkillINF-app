import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'fs';
import * as path from 'path';

const BASE_URL = 'http://127.0.0.1:5176';
const OUT_DIR = path.resolve('test-results', 'onboarding-home-after');
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: false },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
  { name: '1440x900', width: 1440, height: 900, isMobile: false },
  { name: '1536x730', width: 1536, height: 730, isMobile: false },
];

async function waitImages(page) {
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
}

(async () => {
  const executablePath =
    process.env.CHROME_EXE ||
    path.join(process.env.LOCALAPPDATA || '', 'ms-playwright', 'chromium-1255', 'chrome-win64', 'chrome.exe');

  const browser = await chromium.launch({
    executablePath,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  const results = [];

  try {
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

      // Step 1 — Domain Selection
      await page.goto(`${BASE_URL}/?screen=interest-setup`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: 'Choose domains' }).waitFor({ state: 'visible', timeout: 8000 });
      await waitImages(page);
      await page.waitForTimeout(300);

      if (['360x800', '390x844', '1366x768'].includes(vp.name)) {
        await page.screenshot({ path: path.join(OUT_DIR, `step1_${vp.name}.png`) });
      }

      const step1Diag = await page.evaluate(() => {
        const domainButtons = [...document.querySelectorAll('section[aria-label="Domain selection"] button[aria-pressed]')];
        const nextBtn = [...document.querySelectorAll('footer button')].find((b) => /Next step/i.test(b.textContent || ''));
        const nextRect = nextBtn?.getBoundingClientRect();
        const shellRect = document.querySelector('.device-screen')?.getBoundingClientRect();
        const brokenImgs = [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
        return {
          domainCount: domainButtons.length,
          selectedText: document.body.innerText.match(/\d+ selected/)?.[0] || null,
          overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          nextBtnVisibleInShell: Boolean(nextRect && shellRect && nextRect.bottom <= shellRect.bottom + 2),
          brokenImgs,
        };
      });

      // Click Cybersecurity card & verify count increments cleanly
      await page.getByRole('button', { name: 'Cybersecurity' }).click();
      const updatedCountText = await page.locator('section[aria-label="Domain selection"]').innerText();
      const countIncremented = updatedCountText.includes('4 selected');

      // Step 2 — Experience Level (NO Primary learning goal)
      await page.getByRole('button', { name: /Next step/i }).click();
      await page.getByRole('heading', { name: 'Current experience level' }).waitFor({ state: 'visible', timeout: 8000 });
      await waitImages(page);
      await page.waitForTimeout(300);

      if (['360x800', '390x844', '1366x768'].includes(vp.name)) {
        await page.screenshot({ path: path.join(OUT_DIR, `step2_${vp.name}.png`) });
      }

      const step2Diag = await page.evaluate(() => {
        const expCards = [...document.querySelectorAll('section[aria-label="Current experience level"] button[aria-pressed]')];
        const hasGoalLabel = /Primary learning goal/i.test(document.body.innerText);
        const textareaCount = document.querySelectorAll('textarea').length;
        const finishBtn = [...document.querySelectorAll('footer button')].find((b) => /Finish setup/i.test(b.textContent || ''));
        const finishRect = finishBtn?.getBoundingClientRect();
        const shellRect = document.querySelector('.device-screen')?.getBoundingClientRect();
        const brokenImgs = [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
        return {
          expCardCount: expCards.length,
          hasGoalLabel,
          textareaCount,
          overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          finishBtnVisibleInShell: Boolean(finishRect && shellRect && finishRect.bottom <= shellRect.bottom + 2),
          brokenImgs,
        };
      });

      // Home Screen
      await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'networkidle' });
      await page.getByText(/Good morning,/i).waitFor({ state: 'visible', timeout: 8000 });
      await waitImages(page);
      await page.waitForTimeout(300);

      if (['360x800', '390x844', '412x915', '1366x768', '1440x900'].includes(vp.name)) {
        await page.screenshot({ path: path.join(OUT_DIR, `home_${vp.name}.png`) });
      }

      const homeDiag = await page.evaluate(() => {
        const mainEl = document.querySelector('main.device-screen__content--home');
        const homeOverflowY = mainEl ? Math.max(0, Math.round(mainEl.scrollHeight - mainEl.clientHeight)) : -1;
        const navRect = document.querySelector('nav.floating-nav, .floating-nav')?.getBoundingClientRect();
        const eventSectionRect = document.querySelector('section[aria-label="Upcoming event"]')?.getBoundingClientRect();
        const navGapPx = navRect && eventSectionRect ? Math.round(navRect.top - eventSectionRect.bottom) : null;
        const brokenImgs = [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
        const ellipsized = [...document.querySelectorAll('main h3, main p')]
          .filter((el) => {
            const cs = getComputedStyle(el);
            return cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth;
          })
          .map((el) => ({
            text: el.textContent?.trim(),
            scrollW: el.scrollWidth,
            clientW: el.clientWidth,
          }));
        const fontsDiag = {
          serifLoaded: document.fonts.check('400 28px "Instrument Serif"'),
          uiLoaded: document.fonts.check('500 14px Inter'),
          h1Font: getComputedStyle(document.querySelector('h1')).fontFamily,
          bodyFont: getComputedStyle(document.body).fontFamily,
        };
        return {
          overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          homeOverflowY,
          navGapPx,
          imgCount: document.querySelectorAll('img').length,
          brokenImgs,
          ellipsized,
          fontsDiag,
        };
      });

      results.push({
        viewport: vp.name,
        errors: errors.length,
        step1Diag,
        countIncremented,
        step2Diag,
        homeDiag,
      });

      await ctx.close();
    }

    // Keyboard focus & Space toggle verification + Dynamic onboarding -> Home flow check at 390x844
    const flowCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const flowPage = await flowCtx.newPage();
    await flowPage.goto(`${BASE_URL}/?screen=interest-setup`, { waitUntil: 'networkidle' });
    const pythonBtn = flowPage.getByRole('button', { name: 'Python' });
    await pythonBtn.focus();
    const pythonFocused = await pythonBtn.evaluate((el) => document.activeElement === el);
    await flowPage.keyboard.press('Space');
    const pythonPressedViaKeyboard = await pythonBtn.getAttribute('aria-pressed');

    await flowPage.getByRole('button', { name: 'Python' }).click();
    await flowPage.getByRole('button', { name: 'UI/UX Design' }).click();
    await flowPage.getByRole('button', { name: 'AI & ML' }).click();
    await flowPage.getByRole('button', { name: /Next step/i }).click();
    const interBtn = flowPage.getByRole('button', { name: /Intermediate/i });
    await interBtn.focus();
    await flowPage.keyboard.press('Enter');
    const interPressedViaKeyboard = await interBtn.getAttribute('aria-pressed');

    await flowPage.getByRole('button', { name: /Finish setup/i }).click();
    await flowPage.getByText(/Good morning,/i).waitFor({ state: 'visible', timeout: 8000 });
    await waitImages(flowPage);
    await flowPage.waitForTimeout(250);
    const dynamicHomeCheck = await flowPage.evaluate(() => {
      const imgs = [...document.querySelectorAll('main img')].map((i) => i.getAttribute('src'));
      return {
        hasWebDevLabCover: imgs.includes('/assets/home-covers/web-development-lab.webp'),
        recommendedHeading: document.querySelector('section[aria-label="Recommended track"] h3')?.textContent?.trim(),
      };
    });
    await flowCtx.close();

    console.log(
      JSON.stringify(
        {
          results,
          keyboardCheck: {
            pythonFocused,
            pythonPressedViaKeyboard,
            interPressedViaKeyboard,
          },
          dynamicHomeCheck,
        },
        null,
        2,
      ),
    );
  } finally {
    await browser.close();
  }
})();
