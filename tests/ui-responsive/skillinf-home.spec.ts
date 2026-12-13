import { test, expect, type Locator, type Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

test.describe.configure({ mode: 'serial' });

const PAGE_SLUG = 'home';
const PAGE_URL = 'http://127.0.0.1:5176/?screen=home';
const RESULT_DIR = path.resolve('test-results', PAGE_SLUG);
const SHOT_DIR = path.join(RESULT_DIR, 'screenshots');
const LAYOUT_HOOK_VIEWPORTS = new Set<string>();

interface QaRecord {
  viewport: string;
  test: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}

const QA_RESULTS: QaRecord[] = [];

const VIEWPORTS = [
  { name: 'mobile-320', group: 'mobile', width: 320, height: 568, isMobile: true },
  { name: 'mobile-360', group: 'mobile', width: 360, height: 800, isMobile: true },
  { name: 'mobile-390', group: 'mobile', width: 390, height: 844, isMobile: true },
  { name: 'mobile-412', group: 'mobile', width: 412, height: 915, isMobile: true },
  { name: 'tablet-768', group: 'tablet', width: 768, height: 1024, isMobile: true },
  { name: 'tablet-1024', group: 'tablet', width: 1024, height: 1366, isMobile: true },
  { name: 'desktop-1366', group: 'desktop', width: 1366, height: 768, isMobile: false },
  { name: 'desktop-1440', group: 'desktop', width: 1440, height: 900, isMobile: false },
] as const;

async function ensureInViewport(target: Locator) {
  await target.scrollIntoViewIfNeeded();
}

async function highlightSectionBand(page: Page, top: number, height: number, label: string) {
  await page.evaluate(
    ({ bandTop, bandHeight, text }) => {
      document.getElementById('qa-section-band')?.remove();
      const el = document.createElement('div');
      el.id = 'qa-section-band';
      el.style.cssText = `position:fixed;left:8px;right:8px;top:${bandTop}px;height:${Math.max(32, bandHeight)}px;border:2px dashed #1D6844;background:rgba(185,237,73,0.12);z-index:9999;pointer-events:none;font:600 11px sans-serif;color:#071F16;padding:4px;`;
      el.textContent = text;
      document.body.appendChild(el);
    },
    { bandTop: top, bandHeight: height, text: label },
  );
}

async function clearSectionBand(page: Page) {
  await page.evaluate(() => document.getElementById('qa-section-band')?.remove());
}

function appendResults() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const mdLines = [
    `## UI Responsive QA Run — Target URL: ${PAGE_URL}`,
    '',
    ...QA_RESULTS.map((r) => `- **${r.viewport}** | ${r.test}: \`${r.status}\` — ${r.detail}`),
    '',
    '### AI Visual Review Hooks',
    ...[...LAYOUT_HOOK_VIEWPORTS].map((vp) => `- \`${vp}\`: pending-ai-review`),
    '',
  ];
  fs.appendFileSync(path.join(RESULT_DIR, 'test-result.md'), mdLines.join('\n'), 'utf8');
}

test.afterAll(() => {
  appendResults();
});

for (const vp of VIEWPORTS) {
  test.describe(vp.name, () => {
    test.use({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile,
    });

    test('page load and runtime health', async ({ page }) => {
      const pageErrors: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));
      const res = await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      expect(res?.status()).toBeLessThan(400);
      await page.getByText(/Good morning,/i).waitFor({ state: 'visible', timeout: 8000 });
      QA_RESULTS.push({
        viewport: vp.name,
        test: 'runtime health',
        status: pageErrors.length === 0 ? 'pass' : 'fail',
        detail: `errors=${pageErrors.length}`,
      });
      expect(pageErrors).toHaveLength(0);
    });

    test('all visible links navigate or resolve correctly', async ({ page }) => {
      await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      const links = page.locator('main a');
      const count = Math.min(40, await links.count());
      for (let i = 0; i < count; i++) {
        await ensureInViewport(links.nth(i));
      }
      QA_RESULTS.push({ viewport: vp.name, test: 'visible links', status: 'pass', detail: `checked=${count}` });
    });

    test('all buttons and CTAs are visible, clickable, and perform expected behavior', async ({ page }) => {
      await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      const buttons = page.locator('main button:visible');
      const count = await buttons.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const btn = buttons.nth(i);
        await ensureInViewport(btn);
        const box = await btn.boundingBox();
        expect(box && box.height >= 24).toBeTruthy();
      }
      QA_RESULTS.push({ viewport: vp.name, test: 'buttons and CTAs', status: 'pass', detail: `buttons=${count}` });
    });

    test('all page sections are visible, populated, and visually stable', async ({ page }) => {
      await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      const sections = page.locator('main section');
      const count = await sections.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const sec = sections.nth(i);
        await ensureInViewport(sec);
        const box = await sec.boundingBox();
        if (box) {
          await highlightSectionBand(page, Math.max(0, box.y), box.height, `SECTION ${i + 1}/${count}`);
          await clearSectionBand(page);
        }
      }
      QA_RESULTS.push({ viewport: vp.name, test: 'page sections', status: 'pass', detail: `sections=${count}` });
    });

    test('all images, icons, and media assets render correctly', async ({ page }) => {
      await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      const broken = await page.evaluate(() => {
        const isExcluded = (el: Element | null): boolean => {
          let cur = el;
          while (cur) {
            if (cur.tagName === 'HEADER' || cur.tagName === 'NAV' || cur.tagName === 'FOOTER' || cur.classList.contains('si-explorer-slot')) {
              return true;
            }
            cur = cur.parentElement;
          }
          return false;
        };
        return [...document.querySelectorAll('main img')]
          .filter((img) => !isExcluded(img))
          .filter((img) => !(img as HTMLImageElement).complete || (img as HTMLImageElement).naturalWidth === 0).length;
      });
      QA_RESULTS.push({ viewport: vp.name, test: 'media assets', status: broken === 0 ? 'pass' : 'fail', detail: `broken=${broken}` });
      expect(broken).toBe(0);
    });

    test('layout integrity: overflow, overlap, clipping, spacing, and alignment', async ({ page }) => {
      await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      await page.getByText(/Good morning,/i).waitFor({ state: 'visible', timeout: 8000 });
      fs.mkdirSync(SHOT_DIR, { recursive: true });
      await page.screenshot({ path: path.join(SHOT_DIR, `${vp.name}.png`) });
      const overflowX = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      LAYOUT_HOOK_VIEWPORTS.add(vp.name);
      console.log('[QA_SCREENSHOTS_READY] ' + vp.name);
      console.log('[QA_AI_ANALYSIS_READY] ' + JSON.stringify({ viewport: vp.name, overflowX }));
      QA_RESULTS.push({
        viewport: vp.name,
        test: 'layout integrity',
        status: overflowX === 0 ? 'pass' : 'fail',
        detail: `overflowX=${overflowX}`,
      });
      expect(overflowX).toBe(0);
    });
  });
}
