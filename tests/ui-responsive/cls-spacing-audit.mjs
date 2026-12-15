import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'node:fs';
import * as path from 'node:path';

const PHASE = process.env.CLS_PHASE || 'before';
const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:5176';
const CHROME_EXE =
  process.env.CHROME_EXE ||
  path.join(
    process.env.LOCALAPPDATA || '',
    'ms-playwright',
    'chromium-1255',
    'chrome-win64',
    'chrome.exe',
  );

const VIDEO_DIR = path.resolve('test-results', 'cls-videos', PHASE);
const OUT_FILE = path.resolve('test-results', `cls-${PHASE}.json`);
fs.mkdirSync(VIDEO_DIR, { recursive: true });

const KEY_LOAD_SCREENS = [
  'splash',
  'welcome',
  'sign-in',
  'create-account',
  'interest-setup',
  'home',
  'explore',
  'internship-detail',
  'my-work',
  'learning-module',
  'project-brief',
  'connect',
  'infi-guide',
  'profile',
  'support',
];

const SLOW_4G = {
  offline: false,
  downloadThroughput: Math.floor((500 * 1024) / 8),
  uploadThroughput: Math.floor((250 * 1024) / 8),
  latency: 150,
};

async function attachShiftObserver(context) {
  await context.addInitScript(() => {
    window.__clsEntries = [];
    window.__clsTotal = 0;
    const obs = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          window.__clsTotal += entry.value;
          window.__clsEntries.push({
            value: Number(entry.value.toFixed(5)),
            startTime: Math.round(entry.startTime),
            sources: (entry.sources || []).slice(0, 3).map((s) => ({
              node: s.node
                ? `${s.node.tagName}.${(s.node.className || '').toString().slice(0, 48)}`
                : 'unknown',
              prev: s.previousRect
                ? [
                    Math.round(s.previousRect.x),
                    Math.round(s.previousRect.y),
                    Math.round(s.previousRect.width),
                    Math.round(s.previousRect.height),
                  ]
                : null,
              curr: s.currentRect
                ? [
                    Math.round(s.currentRect.x),
                    Math.round(s.currentRect.y),
                    Math.round(s.currentRect.width),
                    Math.round(s.currentRect.height),
                  ]
                : null,
            })),
          });
        }
      }
    });
    obs.observe({ type: 'layout-shift', buffered: true });
  });
}

async function applySlow4G(page) {
  const client = await page.context().newCDPSession(page);
  await client.send('Network.enable');
  await client.send('Network.setCacheDisabled', { cacheDisabled: true });
  await client.send('Network.emulateNetworkConditions', SLOW_4G);
  return client;
}

async function runAudit() {
  const browser = await chromium.launch({
    executablePath: CHROME_EXE,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  const results = {
    phase: PHASE,
    baseUrl: BASE_URL,
    timestamp: new Date().toISOString(),
    mobileLoadCls: [],
    desktopLoadCls: [],
    homeViewports: [],
    fabBottomOverlap: [],
    interactiveShifts: [],
  };

  // 1. Mobile (390x844) Cold-Cache Slow-4G Load CLS across key screens (with video)
  for (const screen of KEY_LOAD_SCREENS) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      recordVideo: { dir: VIDEO_DIR, size: { width: 390, height: 844 } },
    });
    await attachShiftObserver(context);
    const page = await context.newPage();
    await applySlow4G(page);

    await page.goto(`${BASE_URL}/?screen=${screen}`, {
      waitUntil: 'load',
      timeout: 60000,
    });
    await page.waitForFunction(
      () =>
        document.querySelectorAll('img').length === 0 ||
        [...document.querySelectorAll('img')].every((i) => i.complete),
      { timeout: 25000 },
    ).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);

    const metrics = await page.evaluate(() => {
      const imgsNoDim = [...document.querySelectorAll('img')]
        .filter((img) => !img.getAttribute('width') || !img.getAttribute('height'))
        .map((img) => ({
          src: img.getAttribute('src') || '',
          w: Math.round(img.getBoundingClientRect().width),
          h: Math.round(img.getBoundingClientRect().height),
        }));

      const fab = document.querySelector('button[aria-label*="Ask Infi"], button[aria-label*="Infi Guide"]');
      const scrollEl = document.querySelector('.device-screen__content');
      let bottomOverlap = null;
      if (fab && scrollEl) {
        scrollEl.scrollTop = scrollEl.scrollHeight;
        const fabR = fab.getBoundingClientRect();
        const children = [...scrollEl.querySelectorAll('section, button, a, article')];
        const lastInteractive = children
          .filter((el) => !el.closest('[aria-hidden="true"]'))
          .map((el) => ({
            text: (el.textContent || '').trim().slice(0, 42),
            rect: el.getBoundingClientRect(),
          }))
          .sort((a, b) => b.rect.bottom - a.rect.bottom)[0];

        if (lastInteractive) {
          const hitX = !(
            lastInteractive.rect.right < fabR.left || lastInteractive.rect.left > fabR.right
          );
          const hitY = !(
            lastInteractive.rect.bottom < fabR.top || lastInteractive.rect.top > fabR.bottom
          );
          bottomOverlap = {
            fabTop: Math.round(fabR.top),
            lastBottom: Math.round(lastInteractive.rect.bottom),
            overlaps: hitX && hitY,
            lastText: lastInteractive.text,
          };
        }
      }

      return {
        cls: Number((window.__clsTotal || 0).toFixed(5)),
        shiftCount: (window.__clsEntries || []).length,
        entries: (window.__clsEntries || []).slice(0, 5),
        imgsWithoutDims: imgsNoDim.length,
        imgsSample: imgsNoDim.slice(0, 5),
        bottomOverlap,
      };
    });

    const videoPath = await page.video()?.path();
    await context.close();
    const namedVideo = path.join(VIDEO_DIR, `mobile-${screen}.webm`);
    if (videoPath && fs.existsSync(videoPath)) {
      fs.renameSync(videoPath, namedVideo);
    }

    results.mobileLoadCls.push({
      screen,
      video: namedVideo,
      ...metrics,
    });
    if (metrics.bottomOverlap) {
      results.fabBottomOverlap.push({ screen, ...metrics.bottomOverlap });
    }
  }

  // 2. Home Multi-Viewport Geometry Check (360x800, 390x844, 412x915, 1366x768, 1440x900, 1536x730)
  const homeViewports = [
    { name: '360x800-mobile', width: 360, height: 800, isMobile: true },
    { name: '390x844-mobile', width: 390, height: 844, isMobile: true },
    { name: '412x915-mobile', width: 412, height: 915, isMobile: true },
    { name: '1366x768-desktop', width: 1366, height: 768, isMobile: false },
    { name: '1440x900-desktop', width: 1440, height: 900, isMobile: false },
    { name: '1536x730-desktop', width: 1536, height: 730, isMobile: false },
  ];

  for (const vp of homeViewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile,
    });
    await attachShiftObserver(context);
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(450);

    const homeDiag = await page.evaluate(() => {
      const homeMain = document.querySelector('.device-screen__content--home');
      const nav = document.querySelector('nav[aria-label="Primary navigation"]');
      const eventCard = document.querySelector('section[aria-label="Upcoming event"]');
      const qaButtons = [...document.querySelectorAll('section[aria-label="Quick access"] button')];
      const avatarBtn = document.querySelector('button[aria-label*="profile"]');
      const h1 = document.querySelector('h1');

      const navR = nav?.getBoundingClientRect();
      const evR = eventCard?.getBoundingClientRect();

      const qaSpacing = qaButtons.map((b) => {
        const img = b.querySelector('img');
        const label = b.querySelector('span:last-child');
        const imgR = img?.getBoundingClientRect();
        const labR = label?.getBoundingClientRect();
        const bR = b.getBoundingClientRect();
        return {
          label: label?.textContent?.trim(),
          height: Math.round(bR.height),
          iconToTextGap: imgR && labR ? Math.round(labR.left - imgR.right) : null,
          labelWrapped: label ? label.getBoundingClientRect().height > 22 : false,
        };
      });

      return {
        cls: Number((window.__clsTotal || 0).toFixed(5)),
        avatarButtonPresent: Boolean(avatarBtn),
        h1Text: h1?.textContent?.trim(),
        homeOverflowY: homeMain ? Math.round(homeMain.scrollHeight - homeMain.clientHeight) : null,
        navGapPx: navR && evR ? Math.round(navR.top - evR.bottom) : null,
        outerOverflowY: Math.round(document.documentElement.scrollHeight - window.innerHeight),
        qaSpacing,
      };
    });

    await context.close();
    results.homeViewports.push({ viewport: vp.name, ...homeDiag });
  }

  // 3. Desktop Load CLS (1440x900)
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      isMobile: false,
      recordVideo: { dir: VIDEO_DIR, size: { width: 1440, height: 900 } },
    });
    await attachShiftObserver(context);
    const page = await context.newPage();
    await applySlow4G(page);
    await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);
    const desktopHome = await page.evaluate(() => ({
      cls: Number((window.__clsTotal || 0).toFixed(5)),
      shiftCount: (window.__clsEntries || []).length,
      entries: (window.__clsEntries || []).slice(0, 5),
    }));
    const videoPath = await page.video()?.path();
    await context.close();
    const namedVideo = path.join(VIDEO_DIR, 'desktop-1440-home.webm');
    if (videoPath && fs.existsSync(videoPath)) {
      fs.renameSync(videoPath, namedVideo);
    }
    results.desktopLoadCls.push({ screen: 'home', video: namedVideo, ...desktopHome });
  }

  // 4. Interactive Layout Shift Checks (after first settle: reset shift counter -> perform action -> measure delta)
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      recordVideo: { dir: VIDEO_DIR, size: { width: 390, height: 844 } },
    });
    await attachShiftObserver(context);
    const page = await context.newPage();

    const runInteractive = async (name, url, actionFn) => {
      await page.goto(`${BASE_URL}${url}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        document.fonts.ready;
        window.__clsTotal = 0;
        window.__clsEntries = [];
      });
      await page.waitForTimeout(200);
      await page.evaluate(() => {
        window.__clsTotal = 0;
        window.__clsEntries = [];
      });
      await actionFn(page);
      await page.waitForTimeout(350);
      const res = await page.evaluate(() => ({
        cls: Number((window.__clsTotal || 0).toFixed(5)),
        shifts: (window.__clsEntries || []).slice(0, 5),
      }));
      results.interactiveShifts.push({ name, ...res });
    };

    await runInteractive('sign-in-validation-error', '/?screen=sign-in', async (p) => {
      const btn = p.locator('form button[type="submit"]');
      await btn.click();
    });

    await runInteractive('create-account-validation-error', '/?screen=create-account', async (p) => {
      const btn = p.locator('form button[type="submit"]');
      await btn.click();
    });

    await runInteractive('support-validation-error', '/?screen=support', async (p) => {
      const btn = p.locator('form button[type="submit"]');
      await btn.click();
    });

    await runInteractive('explore-filter-chip', '/?screen=explore', async (p) => {
      const chip = p.getByRole('button', { name: 'Web Development' });
      if (await chip.count()) await chip.first().click();
    });

    await runInteractive('connect-pass-and-profile', '/?screen=connect', async (p) => {
      const fullBtn = p.getByRole('button', { name: /Full profile/i });
      if (await fullBtn.count()) await fullBtn.first().click();
      await p.waitForTimeout(250);
      await p.keyboard.press('Escape');
      const passBtn = p.getByRole('button', { name: /Pass/i });
      if (await passBtn.count()) await passBtn.first().click();
    });

    const videoPath = await page.video()?.path();
    await context.close();
    const namedVideo = path.join(VIDEO_DIR, 'mobile-interactive-flows.webm');
    if (videoPath && fs.existsSync(videoPath)) {
      fs.renameSync(videoPath, namedVideo);
    }
  }

  await browser.close();
  fs.writeFileSync(OUT_FILE, JSON.stringify(results, null, 2));
  console.log(`Saved ${OUT_FILE}`);
  console.log(
    JSON.stringify(
      {
        worstMobileLoadCls: [...results.mobileLoadCls]
          .sort((a, b) => b.cls - a.cls)
          .slice(0, 6)
          .map(({ screen, cls, imgsWithoutDims, bottomOverlap }) => ({
            screen,
            cls,
            imgsWithoutDims,
            bottomOverlap,
          })),
        homeViewports: results.homeViewports,
        interactiveShifts: results.interactiveShifts,
        desktopLoadCls: results.desktopLoadCls,
      },
      null,
      2,
    ),
  );
}

runAudit().catch((err) => {
  console.error(err);
  process.exit(1);
});
