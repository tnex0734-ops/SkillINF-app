import { chromium } from 'file:///C:/Users/TNEX/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core/index.mjs';
import * as fs from 'node:fs';
import * as path from 'node:path';

const BASE_URL = process.env.TARGET_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('test-results', 'v11');
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
  { name: '1440x900', width: 1440, height: 900, isMobile: false },
  { name: '1536x730', width: 1536, height: 730, isMobile: false },
];

async function waitImagesAndFonts(page) {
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
  await page.waitForTimeout(400);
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

  const report = { viewports: [], interactions: {} };

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', (e) => pageErrors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') pageErrors.push(m.text());
      });

      // 1. HOME SCREEN CHECK
      await page.goto(`${BASE_URL}/?screen=home`, { waitUntil: 'networkidle' });
      await waitImagesAndFonts(page);
      await page.screenshot({ path: path.join(OUT_DIR, `home-${vp.name}.png`) });

      const homeCheck = await page.evaluate(() => {
        const homeMain = document.querySelector('.device-screen__content--home');
        const h1 = document.querySelector('h1');
        const eyebrow = [...document.querySelectorAll('span')].find((s) =>
          s.textContent?.includes('MODULE 02'),
        );
        const programEyebrow = document.querySelector('.si-active-eyebrow');
        const contBtn = document.querySelector(
          'section[aria-label="Current learning track"] button',
        );
        const qaButtons = [
          ...document.querySelectorAll('section[aria-label="Quick access"] button'),
        ];
        const nav = document.querySelector('nav[aria-label="Primary navigation"]');
        const eventCard = document.querySelector('section[aria-label="Upcoming event"]');

        const qaDetails = qaButtons.map((b) => {
          const labelEl = b.querySelector('span:last-child');
          const iconEl = b.querySelector('img');
          const bRect = b.getBoundingClientRect();
          const lRect = labelEl?.getBoundingClientRect();
          const iRect = iconEl?.getBoundingClientRect();
          return {
            text: labelEl?.textContent?.trim(),
            clippedOrWrapped: labelEl
              ? labelEl.scrollWidth > labelEl.clientWidth + 1 ||
                lRect.height > 22
              : false,
            iconGapPx: iRect && lRect ? Math.round(lRect.left - iRect.right) : null,
            height: Math.round(bRect.height),
          };
        });

        return {
          overflowX: Math.round(
            document.documentElement.scrollWidth - document.documentElement.clientWidth,
          ),
          homeOverflowY: homeMain
            ? Math.round(homeMain.scrollHeight - homeMain.clientHeight)
            : null,
          navGapPx:
            nav && eventCard
              ? Math.round(
                  nav.getBoundingClientRect().top -
                    eventCard.getBoundingClientRect().bottom,
                )
              : null,
          greetingTopY: h1 ? Math.round(h1.getBoundingClientRect().top) : null,
          module02SingleLine: eyebrow ? eyebrow.getBoundingClientRect().height < 26 : false,
          programEyebrowTruncated: programEyebrow
            ? programEyebrow.scrollWidth > programEyebrow.clientWidth + 1
            : false,
          continueBtnWidth: contBtn ? Math.round(contBtn.getBoundingClientRect().width) : null,
          qaDetails,
        };
      });

      // 2. INTERNSHIP TRACKS CHECK
      await page.goto(`${BASE_URL}/?screen=internship-results`, {
        waitUntil: 'networkidle',
      });
      await waitImagesAndFonts(page);
      await page.screenshot({ path: path.join(OUT_DIR, `tracks-${vp.name}.png`) });

      const tracksCheck = await page.evaluate(() => {
        const bodyText = document.body.innerText;
        const headerText = document.querySelector('header')?.innerText || '';
        const savedFilterBtn = document.querySelector(
          'button[aria-label*="Filter saved tracks"]',
        );
        const cards = [...document.querySelectorAll('main article')];
        return {
          overflowX: Math.round(
            document.documentElement.scrollWidth - document.documentElement.clientWidth,
          ),
          hasRefreshBtn: /Refresh/i.test(headerText),
          hasSampleSubtitle: /sample programmes/i.test(headerText),
          hasDurationNote: /Durations vary by track/i.test(bodyText),
          hasAcceptedBadge: /Accepted \(Demo\)/i.test(bodyText),
          hasOutcomeDescriptions: /Ship a complete mobile product case study/i.test(
            bodyText,
          ),
          savedFilterIsIconOnly: savedFilterBtn
            ? !/Saved/i.test(savedFilterBtn.textContent || '')
            : false,
          cardCount: cards.length,
        };
      });

      // 3. MY WORK CHECK
      await page.goto(`${BASE_URL}/?screen=my-work`, { waitUntil: 'networkidle' });
      await waitImagesAndFonts(page);
      await page.screenshot({ path: path.join(OUT_DIR, `my-work-${vp.name}.png`) });

      const myWorkCheck = await page.evaluate(() => {
        const bodyText = document.querySelector('main')?.innerText || '';
        const heroCard = document.querySelector(
          'section[aria-label="Current learning workspace"] article',
        );
        const wsEyebrow = [...(heroCard?.querySelectorAll('p') || [])].find((p) =>
          p.textContent?.includes('ACTIVE WORKSPACE'),
        );
        const heroImg = heroCard?.querySelector('img');
        const hasMascotInHero = Boolean(heroCard?.querySelector('img[src*="mascot"]'));
        const continueBtn = [...(heroCard?.querySelectorAll('button') || [])].find((b) =>
          b.textContent?.includes('Continue lesson'),
        );
        const projectSec = document.querySelector('section[aria-label="Project and Review"]');
        const checklistSec = document.querySelector(
          'section[aria-label*="checklist"]',
        );
        const nav = document.querySelector('nav[aria-label="Primary navigation"]');
        const scrollMain = document.querySelector('.device-screen__content');

        // Scroll to bottom to verify bottom nav does not obscure final checklist row
        if (scrollMain) scrollMain.scrollTop = scrollMain.scrollHeight;
        const lastChecklistRow = checklistSec
          ? checklistSec.querySelector('.si-card-neutral:last-child')
          : null;
        const navOverlapAfterScroll =
          nav && lastChecklistRow
            ? lastChecklistRow.getBoundingClientRect().bottom >
              nav.getBoundingClientRect().top + 2
            : false;

        return {
          overflowX: Math.round(
            document.documentElement.scrollWidth - document.documentElement.clientWidth,
          ),
          hasMascotInHero,
          customArtLoaded: Boolean(
            heroImg &&
              heroImg.getAttribute('src')?.includes('ui-design-system-hierarchy.webp') &&
              heroImg.complete &&
              heroImg.naturalWidth > 0,
          ),
          hasOversizedAllLessonsBtn: [...(heroCard?.querySelectorAll('button') || [])].some(
            (b) => /^All lessons$/i.test(b.textContent?.trim() || ''),
          ),
          hasViewAllLessonsLink: /View all lessons/i.test(bodyText),
          continueBtnFitsCard:
            heroCard && continueBtn
              ? continueBtn.getBoundingClientRect().right <=
                  heroCard.getBoundingClientRect().right - 12 &&
                continueBtn.getBoundingClientRect().left >=
                  heroCard.getBoundingClientRect().left + 12
              : false,
          projectBeforeChecklist:
            projectSec && checklistSec
              ? projectSec.getBoundingClientRect().top <
                checklistSec.getBoundingClientRect().top
              : false,
          hasCertificateWallet: /Certificate Wallet/i.test(bodyText),
          emptyCircleButtonsCount: checklistSec
            ? [...checklistSec.querySelectorAll('button')].filter(
                (b) =>
                  b.className.includes('rounded-full') &&
                  b.className.includes('text-transparent'),
              ).length
            : null,
          wsEyebrowSingleLine: wsEyebrow
            ? wsEyebrow.getBoundingClientRect().height <= 22
            : false,
          navOverlapAfterScroll,
        };
      });

      report.viewports.push({
        viewport: vp.name,
        errors: pageErrors.length,
        homeCheck,
        tracksCheck,
        myWorkCheck,
      });

      // Capture interactive state screenshot cleanly at 390x844
      if (vp.name === '390x844') {
        // Test My Work scrolled view + task toggle
        await page.screenshot({ path: path.join(OUT_DIR, `my-work-390x844-scrolled.png`) });
        const firstTaskToggle = page
          .locator('section[aria-label*="checklist"] button[aria-pressed]')
          .first();
        await firstTaskToggle.click();
        report.interactions.taskToggled = await firstTaskToggle.getAttribute('aria-pressed');

        // Test Internship Tracks filter & bookmark
        await page.goto(`${BASE_URL}/?screen=internship-results`, {
          waitUntil: 'networkidle',
        });
        await waitImagesAndFonts(page);
        await page.getByRole('button', { name: 'Python', exact: true }).click();
        report.interactions.pythonFilteredCount = await page
          .locator('main article')
          .count();
        await page.getByRole('button', { name: 'All', exact: true }).click();
        const savedFilterBtn = page.getByRole('button', { name: /Filter saved tracks/i });
        await savedFilterBtn.click();
        report.interactions.savedFilteredCount = await page
          .locator('main article')
          .count();
      }

      await context.close();
    }

    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
})();
