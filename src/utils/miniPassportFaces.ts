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
const CARD_H = 728;

function loadAssetImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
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

    // Reserve top 104px vertically around center for the 3D lanyard slot punch
    // Left top: Official unmodified Skillinf logo
    if (logoImg && logoImg.naturalWidth > 0) {
      const targetH = 68;
      const targetW = (logoImg.naturalWidth / logoImg.naturalHeight) * targetH;
      fctx.drawImage(logoImg, 64, 122, targetW, targetH);
    }

    // Right top: Compact label + status indicator
    fctx.font = '600 24px "IBM Plex Mono", monospace';
    fctx.fillStyle = '#1D6844';
    fctx.textAlign = 'right';
    fctx.textBaseline = 'middle';
    fctx.fillText('SKILL PASSPORT', CARD_W - 64, 142);
    fctx.textAlign = 'left';

    drawPill(fctx, CARD_W - 242, 170, 44, data.statusLabel, {
      fill: '#E2EBDD',
      stroke: 'rgba(18, 61, 44, 0.18)',
      textColor: '#0B2B1E',
      font: '600 24px Inter, system-ui, sans-serif',
      padX: 22,
      dotColor: '#1D6844',
    });

    // Identity cluster: Organic avatar medallion + Instrument Serif name + domain
    const avatarX = 64;
    const avatarY = 258;
    const avatarSize = 156;

    roundRectPath(fctx, avatarX, avatarY, avatarSize, avatarSize, 40);
    fctx.fillStyle = '#0B2B1E';
    fctx.fill();
    fctx.strokeStyle = 'rgba(185, 237, 73, 0.45)';
    fctx.lineWidth = 3;
    fctx.stroke();

    // Subtle lime corner sparkle dot on avatar frame
    fctx.beginPath();
    fctx.arc(avatarX + avatarSize - 24, avatarY + 26, 9, 0, Math.PI * 2);
    fctx.fillStyle = '#B9ED49';
    fctx.fill();

    fctx.fillStyle = '#B9ED49';
    fctx.font = '700 58px Inter, system-ui, sans-serif';
    fctx.textAlign = 'center';
    fctx.textBaseline = 'middle';
    fctx.fillText(
      data.initials,
      avatarX + avatarSize / 2,
      avatarY + avatarSize / 2 + 2,
    );
    fctx.textAlign = 'left';

    const textX = avatarX + avatarSize + 36;
    const maxNameW = CARD_W - textX - 64;
    fctx.fillStyle = '#0B2B1E';
    fctx.font = '400 82px "Instrument Serif", Georgia, serif';
    fctx.textBaseline = 'alphabetic';
    fctx.fillText(fitText(fctx, data.name, maxNameW), textX, 334);

    fctx.fillStyle = '#1D6844';
    fctx.font = '600 34px Inter, system-ui, sans-serif';
    fctx.fillText(fitText(fctx, data.domain, maxNameW), textX, 390);

    // Subtle divider hairline
    fctx.strokeStyle = 'rgba(11, 43, 30, 0.12)';
    fctx.lineWidth = 2;
    fctx.beginPath();
    fctx.moveTo(64, 464);
    fctx.lineTo(CARD_W - 64, 464);
    fctx.stroke();

    // Bottom section: 2-3 core skills
    fctx.fillStyle = '#536258';
    fctx.font = '600 22px "IBM Plex Mono", monospace';
    fctx.fillText('KEY SKILLS', 64, 514);

    let chipX = 64;
    const chipY = 544;
    const maxChipRight = CARD_W - 64;
    for (const skill of data.skills.slice(0, 3)) {
      fctx.font = '600 29px Inter, system-ui, sans-serif';
      const expectedW = fctx.measureText(skill).width + 54;
      if (chipX + expectedW > maxChipRight) break;
      const drawnW = drawPill(fctx, chipX, chipY, 62, skill, {
        fill: '#123D2C',
        textColor: '#F5F2E8',
        font: '600 29px Inter, system-ui, sans-serif',
        padX: 27,
      });
      chipX += drawnW + 16;
    }

    fctx.fillStyle = '#536258';
    fctx.font = '500 23px Inter, system-ui, sans-serif';
    fctx.textAlign = 'right';
    fctx.fillText('Tap to flip ↻', CARD_W - 64, 658);
    fctx.textAlign = 'left';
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
    bctx.font = '600 25px "IBM Plex Mono", monospace';
    bctx.fillText('SKILLINF MINI PASSPORT', 64, 150);

    drawPill(bctx, CARD_W - 240, 120, 44, 'SAMPLE', {
      fill: 'rgba(185, 237, 73, 0.14)',
      stroke: 'rgba(185, 237, 73, 0.35)',
      textColor: '#DDF69C',
      font: '600 22px "IBM Plex Mono", monospace',
      padX: 24,
    });

    // Structured 2x2 credential details grid with clean 2-line wrap
    const drawField = (
      x: number,
      y: number,
      w: number,
      label: string,
      value: string,
    ) => {
      roundRectPath(bctx, x, y, w, 162, 24);
      bctx.fillStyle = 'rgba(245, 242, 232, 0.065)';
      bctx.fill();
      bctx.strokeStyle = 'rgba(221, 246, 156, 0.18)';
      bctx.lineWidth = 2;
      bctx.stroke();

      bctx.fillStyle = '#A9BEA1';
      bctx.font = '600 21px "IBM Plex Mono", monospace';
      bctx.fillText(label, x + 28, y + 46);

      bctx.fillStyle = '#F5F2E8';
      bctx.font = '600 29px Inter, system-ui, sans-serif';
      const lines = wrapTextLines(bctx, value, w - 56, 2);
      lines.forEach((line, idx) => {
        bctx.fillText(line, x + 28, y + 92 + idx * 38);
      });
    };

    const colW = 434;
    const leftX = 64;
    const rightX = CARD_W - 64 - colW;
    drawField(leftX, 198, colW, 'INSTITUTION', data.college);
    drawField(rightX, 198, colW, 'COMPLETED WORK', data.completedProjectsText);
    drawField(leftX, 382, colW, 'CERTIFICATES', data.earnedCertificatesText);
    drawField(
      rightX,
      382,
      colW,
      'PORTFOLIO',
      data.portfolioDestination.replace(/^https?:\/\//, ''),
    );

    // Bottom footer: Official unmodified Skillinf logo in a crisp ivory identity pill
    if (logoImg && logoImg.naturalWidth > 0) {
      const targetH = 44;
      const targetW = (logoImg.naturalWidth / logoImg.naturalHeight) * targetH;
      const plateW = targetW + 36;
      const plateH = 62;
      const plateX = 64;
      const plateY = 584;
      roundRectPath(bctx, plateX, plateY, plateW, plateH, 16);
      bctx.fillStyle = '#F5F2E8';
      bctx.fill();
      bctx.drawImage(logoImg, plateX + 18, plateY + 9, targetW, targetH);
    }

    bctx.fillStyle = '#A9BEA1';
    bctx.font = '500 23px Inter, system-ui, sans-serif';
    bctx.textAlign = 'right';
    bctx.fillText('Local prototype · Sample data', CARD_W - 64, 624);
    bctx.textAlign = 'left';
  }

  return {
    frontUrl: frontCanvas.toDataURL('image/png'),
    backUrl: backCanvas.toDataURL('image/png'),
  };
}
