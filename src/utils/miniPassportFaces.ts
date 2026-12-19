import { BRAND_ASSETS, PASSPORT_ASSETS } from '@/data/assets';

export interface MiniPassportFaceData {
  name: string;
  initials: string;
  domain: string;
  skills: string[];
  college: string;
  completedProjectsText: string;
  earnedCertificatesText: string;
  portfolioDestination: string;
  statusLabel: string;
}

export interface RenderedPassportFaces {
  frontUrl: string;
  backUrl: string;
}

const CARD_W = 1024;
const CARD_H = 640;

const assetImageCache = new Map<string, Promise<HTMLImageElement | null>>();
const renderedFacesCache = new Map<string, RenderedPassportFaces>();

function buildFaceCacheKey(data: MiniPassportFaceData): string {
  return JSON.stringify([
    data.name,
    data.initials,
    data.domain,
    data.skills,
    data.college,
    data.completedProjectsText,
    data.earnedCertificatesText,
    data.portfolioDestination,
    data.statusLabel,
  ]);
}

export function getCachedMiniPassportFaces(
  data: MiniPassportFaceData,
): RenderedPassportFaces | null {
  return renderedFacesCache.get(buildFaceCacheKey(data)) ?? null;
}

function drawRotateFlipHint(
  ctx: CanvasRenderingContext2D,
  rightX: number,
  centerY: number,
  label: string,
  textColor: string,
  borderColor: string,
  fillColor: string,
) {
  ctx.save();
  ctx.font = '600 24px Inter, system-ui, sans-serif';
  const textW = ctx.measureText(label).width;
  const pillH = 46;
  const pillW = Math.ceil(textW + 68);
  const pillX = rightX - pillW;
  const pillY = centerY - pillH / 2;

  roundRectPath(ctx, pillX, pillY, pillW, pillH, pillH / 2);
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle rotate arrow icon
  const iconCx = pillX + 24;
  const iconCy = centerY;
  ctx.strokeStyle = textColor;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(iconCx, iconCy, 8, -Math.PI * 0.7, Math.PI * 0.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(iconCx + 5, iconCy - 9);
  ctx.lineTo(iconCx + 8, iconCy - 3);
  ctx.lineTo(iconCx + 2, iconCy - 2);
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, pillX + 40, centerY + 1);
  ctx.restore();
}

function loadAssetImage(src: string): Promise<HTMLImageElement | null> {
  const existing = assetImageCache.get(src);
  if (existing) return existing;
  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  assetImageCache.set(src, promise);
  return promise;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let clipped = text;
  while (clipped.length > 2 && ctx.measureText(`${clipped}...`).width > maxWidth) {
    clipped = clipped.slice(0, -1);
  }
  return `${clipped.trimEnd()}...`;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (lines.length < maxLines && current) {
    lines.push(current);
  }

  const usedWords = lines.join(' ').split(/\s+/).filter(Boolean).length;
  if (usedWords < words.length && lines.length > 0) {
    lines[lines.length - 1] = fitText(ctx, `${lines[lines.length - 1]}...`, maxWidth);
  } else if (lines.length > 0) {
    lines[lines.length - 1] = fitText(ctx, lines[lines.length - 1], maxWidth);
  }
  return lines;
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  h: number,
  text: string,
  opts: {
    fill: string;
    stroke?: string;
    textColor: string;
    font: string;
    padX?: number;
    dotColor?: string;
  },
): number {
  ctx.save();
  ctx.font = opts.font;
  const padX = opts.padX ?? 24;
  const dotSpace = opts.dotColor ? 22 : 0;
  const textW = ctx.measureText(text).width;
  const w = Math.ceil(textW + padX * 2 + dotSpace);

  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = opts.fill;
  ctx.fill();
  if (opts.stroke) {
    ctx.strokeStyle = opts.stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  if (opts.dotColor) {
    ctx.beginPath();
    ctx.arc(x + padX + 5, y + h / 2, 6, 0, Math.PI * 2);
    ctx.fillStyle = opts.dotColor;
    ctx.fill();
  }

  ctx.fillStyle = opts.textColor;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX + dotSpace, y + h / 2 + 1);
  ctx.restore();
  return w;
}

export async function renderMiniPassportFaces(
  data: MiniPassportFaceData,
): Promise<RenderedPassportFaces> {
  if (typeof document === 'undefined') {
    return {
      frontUrl: PASSPORT_ASSETS.frontBg,
      backUrl: PASSPORT_ASSETS.backBg,
    };
  }

  const cacheKey = buildFaceCacheKey(data);
  const cached = renderedFacesCache.get(cacheKey);
  if (cached) return cached;

  if ('fonts' in document) {
    await document.fonts.ready.catch(() => undefined);
  }

  const [frontBgImg, backBgImg, logoImg] = await Promise.all([
    loadAssetImage(PASSPORT_ASSETS.frontBg),
    loadAssetImage(PASSPORT_ASSETS.backBg),
    loadAssetImage(BRAND_ASSETS.logoPng),
  ]);

  /* ------------------------------ FRONT ARTWORK ------------------------------ */
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = CARD_W;
  frontCanvas.height = CARD_H;
  const fctx = frontCanvas.getContext('2d');

  if (fctx) {
    if (frontBgImg) {
      fctx.drawImage(frontBgImg, 0, 0, CARD_W, CARD_H);
    } else {
      fctx.fillStyle = '#F5F2E8';
      fctx.fillRect(0, 0, CARD_W, CARD_H);
    }

    // Reserve top 92px vertically around center for the 3D lanyard slot punch
    // Left top: Official unmodified Skillinf logo
    if (logoImg && logoImg.naturalWidth > 0) {
      const targetH = 68;
      const targetW = (logoImg.naturalWidth / logoImg.naturalHeight) * targetH;
      fctx.drawImage(logoImg, 56, 94, targetW, targetH);
    }

    // Right top: High-contrast label + status indicator
    fctx.font = '700 24px "IBM Plex Mono", monospace';
    fctx.fillStyle = '#0E4B32';
    fctx.textAlign = 'right';
    fctx.textBaseline = 'middle';
    fctx.fillText('SKILL PASSPORT', CARD_W - 56, 112);
    fctx.textAlign = 'left';

    drawPill(fctx, CARD_W - 236, 138, 44, data.statusLabel, {
      fill: '#DCE8D5',
      stroke: 'rgba(11, 43, 30, 0.24)',
      textColor: '#071F16',
      font: '700 23px Inter, system-ui, sans-serif',
      padX: 20,
      dotColor: '#17623E',
    });

    // Identity cluster: Organic avatar medallion + crisp Instrument Serif name + domain
    const avatarX = 56;
    const avatarY = 206;
    const avatarSize = 148;

    roundRectPath(fctx, avatarX, avatarY, avatarSize, avatarSize, 36);
    fctx.fillStyle = '#071F16';
    fctx.fill();
    fctx.strokeStyle = 'rgba(185, 237, 73, 0.55)';
    fctx.lineWidth = 3;
    fctx.stroke();

    fctx.beginPath();
    fctx.arc(avatarX + avatarSize - 22, avatarY + 22, 8, 0, Math.PI * 2);
    fctx.fillStyle = '#B9ED49';
    fctx.fill();

    fctx.fillStyle = '#B9ED49';
    fctx.font = '700 56px Inter, system-ui, sans-serif';
    fctx.textAlign = 'center';
    fctx.textBaseline = 'middle';
    fctx.fillText(
      data.initials,
      avatarX + avatarSize / 2,
      avatarY + avatarSize / 2 + 2,
    );
    fctx.textAlign = 'left';

    const textX = avatarX + avatarSize + 32;
    const maxNameW = CARD_W - textX - 56;
    const fittedName = fitText(fctx, data.name, maxNameW);
    fctx.fillStyle = '#071F16';
    fctx.font = '400 84px "Instrument Serif", Georgia, serif';
    fctx.textBaseline = 'alphabetic';
    fctx.strokeStyle = 'rgba(7, 31, 22, 0.55)';
    fctx.lineWidth = 1.1;
    fctx.strokeText(fittedName, textX, 278);
    fctx.fillText(fittedName, textX, 278);

    fctx.fillStyle = '#0E4B32';
    fctx.font = '600 35px Inter, system-ui, sans-serif';
    fctx.fillText(fitText(fctx, data.domain, maxNameW), textX, 330);

    // Subtle divider hairline
    fctx.strokeStyle = 'rgba(11, 43, 30, 0.16)';
    fctx.lineWidth = 2;
    fctx.beginPath();
    fctx.moveTo(56, 386);
    fctx.lineTo(CARD_W - 56, 386);
    fctx.stroke();

    // Bottom section: high-contrast skill chips + flip affordance
    fctx.fillStyle = '#36493E';
    fctx.font = '700 22px "IBM Plex Mono", monospace';
    fctx.fillText('KEY SKILLS', 56, 430);

    let chipX = 56;
    const chipY = 454;
    const maxChipRight = CARD_W - 56;
    for (const skill of data.skills.slice(0, 3)) {
      fctx.font = '600 29px Inter, system-ui, sans-serif';
      const expectedW = fctx.measureText(skill).width + 48;
      if (chipX + expectedW > maxChipRight) break;
      const drawnW = drawPill(fctx, chipX, chipY, 58, skill, {
        fill: '#071F16',
        textColor: '#FAF8F0',
        font: '600 29px Inter, system-ui, sans-serif',
        padX: 24,
      });
      chipX += drawnW + 14;
    }

    drawRotateFlipHint(
      fctx,
      CARD_W - 56,
      572,
      'Tap to flip',
      '#071F16',
      'rgba(11, 43, 30, 0.30)',
      'rgba(226, 235, 221, 0.96)',
    );
  }

  /* ------------------------------ BACK ARTWORK ------------------------------- */
  const backCanvas = document.createElement('canvas');
  backCanvas.width = CARD_W;
  backCanvas.height = CARD_H;
  const bctx = backCanvas.getContext('2d');

  if (bctx) {
    if (backBgImg) {
      bctx.drawImage(backBgImg, 0, 0, CARD_W, CARD_H);
    } else {
      bctx.fillStyle = '#0B2B1E';
      bctx.fillRect(0, 0, CARD_W, CARD_H);
    }

    // Header row safely below top lanyard punch slot
    bctx.fillStyle = '#DDF69C';
    bctx.font = '600 23px "IBM Plex Mono", monospace';
    bctx.fillText('SKILL PASSPORT', 60, 126);

    drawPill(bctx, CARD_W - 220, 98, 42, 'SAMPLE', {
      fill: 'rgba(185, 237, 73, 0.14)',
      stroke: 'rgba(185, 237, 73, 0.35)',
      textColor: '#DDF69C',
      font: '600 20px "IBM Plex Mono", monospace',
      padX: 22,
    });

    const drawField = (
      x: number,
      y: number,
      w: number,
      label: string,
      value: string,
    ) => {
      roundRectPath(bctx, x, y, w, 146, 22);
      bctx.fillStyle = 'rgba(245, 242, 232, 0.075)';
      bctx.fill();
      bctx.strokeStyle = 'rgba(221, 246, 156, 0.20)';
      bctx.lineWidth = 2;
      bctx.stroke();

      bctx.fillStyle = '#C7D8C0';
      bctx.font = '700 21px "IBM Plex Mono", monospace';
      bctx.fillText(label, x + 24, y + 38);

      bctx.fillStyle = '#FAF8F0';
      bctx.font = '600 28px Inter, system-ui, sans-serif';
      const lines = wrapTextLines(bctx, value, w - 48, 2);
      lines.forEach((line, idx) => {
        bctx.fillText(line, x + 24, y + 82 + idx * 36);
      });
    };

    const colW = 438;
    const leftX = 60;
    const rightX = CARD_W - 60 - colW;
    drawField(leftX, 162, colW, 'INSTITUTION', data.college);
    drawField(rightX, 162, colW, 'COMPLETED WORK', data.completedProjectsText);
    drawField(leftX, 326, colW, 'CERTIFICATES', data.earnedCertificatesText);
    if (data.portfolioDestination) {
      drawField(
        rightX,
        326,
        colW,
        'PORTFOLIO',
        data.portfolioDestination.replace(/^https?:\/\//, ''),
      );
    }

    // Bottom footer: Official unmodified Skillinf logo plate + internal flip back cue
    if (logoImg && logoImg.naturalWidth > 0) {
      const targetH = 38;
      const targetW = (logoImg.naturalWidth / logoImg.naturalHeight) * targetH;
      const plateW = targetW + 30;
      const plateH = 54;
      const plateX = 60;
      const plateY = 524;
      roundRectPath(bctx, plateX, plateY, plateW, plateH, 14);
      bctx.fillStyle = '#F5F2E8';
      bctx.fill();
      bctx.drawImage(logoImg, plateX + 15, plateY + 8, targetW, targetH);
    }

    drawRotateFlipHint(
      bctx,
      CARD_W - 56,
      552,
      'Tap for front',
      '#DDF69C',
      'rgba(185, 237, 73, 0.38)',
      'rgba(11, 43, 30, 0.9)',
    );
  }

  const result = {
    frontUrl: frontCanvas.toDataURL('image/png'),
    backUrl: backCanvas.toDataURL('image/png'),
  };
  renderedFacesCache.set(cacheKey, result);
  return result;
}
