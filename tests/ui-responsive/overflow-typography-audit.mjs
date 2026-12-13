import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'fs';
import * as path from 'path';

const SCREENS = [
  'splash', 'welcome', 'sign-in', 'create-account', 'interest-setup',
  'home', 'dashboard', 'explore', 'internship-results', 'internship-detail',
  'application-state', 'my-work', 'learning-module', 'lesson-detail',
  'project-brief', 'project-submission', 'review-feedback',
  'events', 'event-detail', 'connect', 'connection-result', 'chat',
  'infi-guide', 'certificates', 'certificate-detail', 'profile',
  'notifications', 'support',
];

const OUT_DIR = path.resolve('test-results', 'audit-28-after');
fs.mkdirSync(OUT_DIR, { recursive: true });

(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_EXE,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await c.newPage();

  const report = [];
  for (const s of SCREENS) {
    await p.goto(`http://127.0.0.1:5176/?screen=${s}`, { waitUntil: 'networkidle' });
    await p.waitForTimeout(550);
    await p.screenshot({ path: path.join(OUT_DIR, `${s}.png`) });
    const diag = await p.evaluate((screenName) => {
      const shell = document.querySelector('.device-shell');
      const shellR = shell?.getBoundingClientRect();
      const overflows = [];
      const textClips = [];
      const fontsUsed = new Set();
      const headings = [];

      const els = [...document.querySelectorAll('main *, header *, section *, article *, form *, button, input')];
      for (const el of els) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (el.closest('[aria-hidden="true"]') || el.closest('[data-aurora-engine]') || el.closest('[data-grainient-engine]') || el.closest('[data-glass-coins-variant]')) continue;
        if (el.tagName === 'ARTICLE' && el.getAttribute('aria-hidden') === 'true') continue;

        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;

        if (el.textContent?.trim()) {
          fontsUsed.add(cs.fontFamily.split(',')[0].replace(/['"]/g, '').trim());
        }
        if (/^H[1-4]$/.test(el.tagName)) {
          headings.push({
            tag: el.tagName,
            text: el.textContent?.trim().slice(0, 30),
            font: cs.fontFamily.split(',')[0].replace(/['"]/g, '').trim(),
            size: cs.fontSize,
            weight: cs.fontWeight,
            lineHeight: cs.lineHeight,
          });
        }

        // Ignore intentional horizontally scrollable chip rails & stacked decks
        const inScrollRail = Boolean(el.closest('.overflow-x-auto'));
        const inDeck = Boolean(el.closest('[aria-roledescription="carousel"]') || el.closest('[aria-label*="discovery card deck"]'));
        if (!inScrollRail && !inDeck && shellR && (r.right > shellR.right + 2 || r.left < shellR.left - 2)) {
          overflows.push({
            tag: el.tagName,
            text: el.textContent?.trim().slice(0, 28) || '',
            left: Math.round(r.left),
            right: Math.round(r.right),
            shellRight: Math.round(shellR.right),
          });
        }

        if ((el.tagName === 'BUTTON' || /^H[1-3]$/.test(el.tagName)) && el.scrollWidth > el.clientWidth + 2 && cs.overflowX === 'hidden') {
          textClips.push({
            tag: el.tagName,
            text: el.textContent?.trim().slice(0, 32),
            scrollW: el.scrollWidth,
            clientW: el.clientWidth,
          });
        }
      }

      return {
        screen: screenName,
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        fonts: [...fontsUsed],
        headings: headings.slice(0, 5),
        overflowCount: overflows.length,
        overflowSample: overflows.slice(0, 4),
        textClipCount: textClips.length,
        textClipSample: textClips.slice(0, 4),
      };
    }, s);
    report.push(diag);
  }
  await c.close();

  // Connect feedback + desktop & multi-phone screenshots
  const extraChecks = {};
  for (const vp of [{ w: 360, h: 800, m: true }, { w: 1366, h: 768, m: false }]) {
    const ec = await b.newContext({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.m, hasTouch: vp.m });
    const ep = await ec.newPage();
    await ep.goto('http://127.0.0.1:5176/?screen=connect', { waitUntil: 'networkidle' });
    await ep.locator('h2', { hasText: 'Meera Nair' }).waitFor({ state: 'visible', timeout: 8000 });
    await ep.waitForTimeout(550);
    await ep.screenshot({ path: path.join(OUT_DIR, `connect_${vp.w}x${vp.h}.png`) });
    if (vp.w === 360) {
      extraChecks.connect360 = await ep.evaluate(() => ({
        hasSwipeHint: /Swipe left to pass|right to connect/i.test(document.body.innerText),
        hasLeftCount: /4 left/i.test(document.body.innerText),
        articleCount: document.querySelectorAll('article').length,
        tablistHeight: Math.round(document.querySelector('[role="tablist"]')?.getBoundingClientRect().height || 0),
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }));
    }
    await ec.close();
  }

  await b.close();
  fs.writeFileSync(path.join(OUT_DIR, 'diagnostics.json'), JSON.stringify({ report, extraChecks }, null, 2));
  const flagged = report.filter((r) => r.overflowCount > 0 || r.textClipCount > 0 || r.overflowX > 0);
  console.log(JSON.stringify({ totalScreens: report.length, flaggedCount: flagged.length, flagged, extraChecks }, null, 2));
})();
