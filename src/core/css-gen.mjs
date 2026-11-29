/**
 * CSS Gradient, Multi-Layer Box-Shadow & Glassmorphism Builders
 */

import { hexToRgb } from './color.mjs';

export function buildGradientCss({
  type = 'linear',
  angle = 135,
  radialShape = 'circle at center',
  stops = [
    { color: '#10b981', pos: 0 },
    { color: '#3b82f6', pos: 100 }
  ]
} = {}) {
  const sorted = [...stops]
    .sort((a, b) => Number(a.pos) - Number(b.pos))
    .map((s) => `${s.color} ${s.pos}%`)
    .join(', ');

  let value;
  if (type === 'radial') {
    value = `radial-gradient(${radialShape}, ${sorted})`;
  } else if (type === 'conic') {
    value = `conic-gradient(from ${angle}deg at 50% 50%, ${sorted})`;
  } else {
    value = `linear-gradient(${angle}deg, ${sorted})`;
  }

  return {
    value,
    css: `background: ${value};`
  };
}

export function hexWithAlpha(hex, alpha = 1) {
  const rgb = hexToRgb(hex) || { r: 0, g: 0, b: 0 };
  const a = Number(Math.max(0, Math.min(1, alpha)).toFixed(2));
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
}

export function buildBoxShadowCss(layers = []) {
  const active = layers.filter((l) => l.enabled !== false);
  if (active.length === 0) {
    return { value: 'none', css: 'box-shadow: none;' };
  }
  const parts = active.map((l) => {
    const prefix = l.inset ? 'inset ' : '';
    return `${prefix}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${hexWithAlpha(l.color, l.opacity)}`;
  });
  const value = parts.join(',\n    ');
  return {
    value: parts.join(', '),
    css: `box-shadow:\n    ${value};`
  };
}

export function buildGlassmorphismCss({
  bgColor = '#ffffff',
  bgOpacity = 0.14,
  blur = 16,
  saturation = 140,
  borderOpacity = 0.28,
  borderRadius = 18
} = {}) {
  const bgRgba = hexWithAlpha(bgColor, bgOpacity);
  const borderRgba = hexWithAlpha('#ffffff', borderOpacity);
  const filterVal = `blur(${blur}px) saturate(${saturation}%)`;

  const css = [
    `background: ${bgRgba};`,
    `backdrop-filter: ${filterVal};`,
    `-webkit-backdrop-filter: ${filterVal};`,
    `border: 1px solid ${borderRgba};`,
    `border-radius: ${borderRadius}px;`,
    `box-shadow: 0 12px 36px rgba(0, 0, 0, 0.22);`
  ].join('\n');

  return {
    bgRgba,
    borderRgba,
    filterVal,
    css
  };
}
