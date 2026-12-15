import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'fs';
import * as path from 'path';

const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:5176';
const OUT_DIR = path.resolve('test-results', 'ss');
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const SCREENS = [
  'splash',
  'welcome',
  'sign-in',
  'create-account',
  'interest-setup',
  'home',
  'dashboard',
  'explore',
  'internship-results',
  'internship-detail',
  'application-state',
  'my-work',
  'learning-module',
  'lesson-detail',
  'project-brief',
  'project-submission',
  'review-feedback',
  'events',
  'event-detail',
  'connect',
  'connection-result',
  'chat',
  'infi-guide',
  'certificates',
  'certificate-detail',
  'profile',
  'notifications',
  'support',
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

  const captured = [];

  try {
    // 1. All 28 core screens at 390x844 mobile viewport (+ Step 2 of interest-setup)
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await mobileCtx.newPage();

    for (let i = 0; i < SCREENS.length; i += 1) {
      const screen = SCREENS[i];
      const num = String(i + 1).padStart(2, '0');
      await page.goto(`${BASE_URL}/?screen=${screen}`, { waitUntil: 'networkidle' });
      await waitImages(page);
      await page.waitForTimeout(screen === 'splash' ? 750 : 400);

      if (screen === 'interest-setup') {
        const s1 = `${num}a-${screen}-step1.png`;
        await page.screenshot({ path: path.join(OUT_DIR, s1) });
        captured.push(s1);
        await page.getByRole('button', { name: /Next step/i }).click();
        await waitImages(page);
        await page.waitForTimeout(350);
        const s2 = `${num}b-${screen}-step2.png`;
        await page.screenshot({ path: path.join(OUT_DIR, s2) });
        captured.push(s2);
      } else {
        const fname = `${num}-${screen}.png`;
        await page.screenshot({ path: path.join(OUT_DIR, fname) });
        captured.push(fname);
      }
    }
    await mobileCtx.close();

    // 2. Additional Home viewports (360x800 & 1366x768 desktop shell)
    for (const vp of [
      { label: '06b-home-360x800.png', width: 360, height: 800, isMobile: true },
      { label: '06c-home-1366x768-desktop.png', width: 1366, height: 768, isMobile: false },
      { label: '06d-home-1536x730-desktop.png', width: 1536, height: 730, isMobile: false },
    ]) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      const p = await ctx.newPage();
      await p.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'networkidle' });
      await waitImages(p);
      await p.waitForTimeout(400);
      await p.screenshot({ path: path.join(OUT_DIR, vp.label) });
      captured.push(vp.label);
      await ctx.close();
    }

    console.log(JSON.stringify({ count: captured.length, captured }, null, 2));
  } finally {
    await browser.close();
  }
})();
