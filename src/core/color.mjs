/**
 * WCAG 2.1 Contrast Checker, Color Auto-Fix, Tailwind 50-950 Scale & Colorblind Simulation
 */

export function normalizeHex(input) {
  let hex = String(input ?? '').trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(hex)) {
    hex = hex
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
  return `#${hex.toLowerCase()}`;
}

export function hexToRgb(input) {
  const hex = normalizeHex(input);
  if (!hex) return null;
  const n = parseInt(hex.slice(1), 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255
  };
}

export function rgbToHex({ r, g, b }) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

export function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

export function hslToRgb({ h, s, l }) {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255)
  };
}

export function relativeLuminance({ r, g, b }) {
  const lin = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

export function getContrastRatio(fgInput, bgInput) {
  const fg = hexToRgb(fgInput);
  const bg = hexToRgb(bgInput);
  if (!fg || !bg) return null;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return {
    ratio: Number(ratio.toFixed(2)),
    rawRatio: ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0,
    aaaLarge: ratio >= 4.5
  };
}

export function autoFixContrast(fgInput, bgInput, targetRatio = 4.5) {
  const fgRgb = hexToRgb(fgInput);
  const bgRgb = hexToRgb(bgInput);
  if (!fgRgb || !bgRgb) return null;

  const current = getContrastRatio(fgInput, bgInput);
  if (current.rawRatio >= targetRatio) {
    return { fixedHex: normalizeHex(fgInput), ratio: current.ratio, changed: false };
  }

  const hsl = rgbToHsl(fgRgb);
  const bgLum = relativeLuminance(bgRgb);
  // Try both lighter and darker directions and pick the closest passing lightness
  let best = null;
  for (let l = 0; l <= 100; l += 1) {
    const candidateHex = rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l }));
    const res = getContrastRatio(candidateHex, bgInput);
    if (res.rawRatio >= targetRatio) {
      const dist = Math.abs(l - hsl.l);
      if (!best || dist < best.dist) {
        best = { fixedHex: candidateHex, ratio: res.ratio, dist };
      }
    }
  }

  if (!best) {
    const fallback = bgLum > 0.179 ? '#000000' : '#ffffff';
    return {
      fixedHex: fallback,
      ratio: getContrastRatio(fallback, bgInput).ratio,
      changed: true
    };
  }
  return { fixedHex: best.fixedHex, ratio: best.ratio, changed: true };
}

const SHADE_LIGHTNESS = {
  50: 97,
  100: 94,
  200: 86,
  300: 77,
  400: 66,
  500: 54,
  600: 44,
  700: 35,
  800: 27,
  900: 20,
  950: 12
};

export function generateColorScale(baseInput) {
  const rgb = hexToRgb(baseInput);
  if (!rgb) return null;
  const hsl = rgbToHsl(rgb);
  const scale = {};
  for (const [step, targetL] of Object.entries(SHADE_LIGHTNESS)) {
    const satAdjust = Number(step) <= 100 ? Math.min(100, hsl.s + 6) : Number(step) >= 900 ? Math.max(10, hsl.s - 8) : hsl.s;
    scale[step] = rgbToHex(hslToRgb({ h: hsl.h, s: satAdjust, l: targetL }));
  }
  return scale;
}

const COLORBLIND_MATRICES = {
  normal: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ],
  protanopia: [
    [0.567, 0.433, 0],
    [0.558, 0.442, 0],
    [0, 0.242, 0.758]
  ],
  deuteranopia: [
    [0.625, 0.375, 0],
    [0.7, 0.3, 0],
    [0, 0.3, 0.7]
  ],
  tritanopia: [
    [0.95, 0.05, 0],
    [0, 0.433, 0.567],
    [0, 0.475, 0.525]
  ],
  achromatopsia: [
    [0.299, 0.587, 0.114],
    [0.299, 0.587, 0.114],
    [0.299, 0.587, 0.114]
  ]
};

export function simulateColorBlindness(hexInput, mode = 'normal') {
  const rgb = hexToRgb(hexInput);
  const m = COLORBLIND_MATRICES[mode] || COLORBLIND_MATRICES.normal;
  if (!rgb) return null;
  return rgbToHex({
    r: rgb.r * m[0][0] + rgb.g * m[0][1] + rgb.b * m[0][2],
    g: rgb.r * m[1][0] + rgb.g * m[1][1] + rgb.b * m[1][2],
    b: rgb.r * m[2][0] + rgb.g * m[2][1] + rgb.b * m[2][2]
  });
}
