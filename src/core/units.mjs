/**
 * CSS PX / REM / PT / Tailwind Scale & Fluid clamp() Typography Calculator
 */

export const TAILWIND_SCALE = [
  { token: '0.5', px: 2 },
  { token: '1', px: 4 },
  { token: '1.5', px: 6 },
  { token: '2', px: 8 },
  { token: '2.5', px: 10 },
  { token: '3', px: 12 },
  { token: '3.5', px: 14 },
  { token: '4', px: 16 },
  { token: '5', px: 20 },
  { token: '6', px: 24 },
  { token: '8', px: 32 },
  { token: '10', px: 40 },
  { token: '12', px: 48 },
  { token: '16', px: 64 },
  { token: '20', px: 80 },
  { token: '24', px: 96 }
];

export function convertPxUnits(pxValue, basePx = 16) {
  const px = Number(pxValue) || 0;
  const base = Number(basePx) > 0 ? Number(basePx) : 16;
  const rem = Number((px / base).toFixed(4));
  const pt = Number((px * 0.75).toFixed(2));
  const nearestTw = TAILWIND_SCALE.reduce((best, cur) =>
    Math.abs(cur.px - px) < Math.abs(best.px - px) ? cur : best
  );
  return {
    px,
    rem,
    pt,
    base,
    tailwindClass: `p-${nearestTw.token} / gap-${nearestTw.token}`,
    tailwindExact: nearestTw.px === px
  };
}

export function buildFluidClamp({
  minPx = 18,
  maxPx = 44,
  minViewport = 375,
  maxViewport = 1280,
  rootPx = 16
} = {}) {
  const minR = Number((minPx / rootPx).toFixed(4));
  const maxR = Number((maxPx / rootPx).toFixed(4));
  const slope = (maxPx - minPx) / Math.max(1, maxViewport - minViewport);
  const interceptPx = minPx - slope * minViewport;
  const interceptRem = Number((interceptPx / rootPx).toFixed(4));
  const slopeVw = Number((slope * 100).toFixed(4));
  const sign = interceptRem >= 0 ? '+' : '-';
  const preferred = `${interceptRem === 0 ? '' : `${Math.abs(interceptRem)}rem ${sign} `}${slopeVw}vw`.replace(/^\+\s*/, '');
  const preferredClean = interceptRem >= 0 ? `${interceptRem}rem + ${slopeVw}vw` : `${slopeVw}vw - ${Math.abs(interceptRem)}rem`;
  const value = `clamp(${minR}rem, ${preferredClean}, ${maxR}rem)`;
  void preferred;
  return {
    value,
    css: `font-size: ${value};`
  };
}
