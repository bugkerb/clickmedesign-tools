/**
 * Aspect Ratio Calculator, Responsive Resize Solver & Social Size Presets
 */

export const ASPECT_PRESETS = [
  { id: '16:9', label: '16:9 HD / YouTube (1920x1080)', w: 1920, h: 1080 },
  { id: '9:16', label: '9:16 Reels / TikTok / Shorts (1080x1920)', w: 1080, h: 1920 },
  { id: 'og', label: '1.91:1 OpenGraph Social Card (1200x630)', w: 1200, h: 630 },
  { id: '4:5', label: '4:5 Instagram Portrait (1080x1350)', w: 1080, h: 1350 },
  { id: '1:1', label: '1:1 Square Avatar / Product (1080x1080)', w: 1080, h: 1080 },
  { id: '4:3', label: '4:3 Classic Presentation (1600x1200)', w: 1600, h: 1200 }
];

export function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function analyzeAspectRatio(width, height) {
  const w = Math.max(1, Number(width) || 1);
  const h = Math.max(1, Number(height) || 1);
  const divisor = gcd(w, h);
  const rw = Math.round(w / divisor);
  const rh = Math.round(h / divisor);
  const decimal = Number((w / h).toFixed(3));
  const orientation = w > h ? 'Landscape' : w < h ? 'Portrait' : 'Square';
  return {
    width: w,
    height: h,
    ratioText: `${rw}:${rh}`,
    decimal,
    orientation,
    css: `aspect-ratio: ${rw} / ${rh};`
  };
}

export function solveWidthForHeight(origW, origH, newH) {
  return Math.max(1, Math.round((Number(newH) * Number(origW)) / Math.max(1, Number(origH))));
}

export function solveHeightForWidth(origW, origH, newW) {
  return Math.max(1, Math.round((Number(newW) * Number(origH)) / Math.max(1, Number(origW))));
}
