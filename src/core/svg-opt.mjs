/**
 * Safe Client-Side SVG Optimizer, CSS Data-URI, Base64 & React JSX Converter
 */

export function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function roundNumbersInText(str, precision = 2) {
  const factor = Math.pow(10, precision);
  return str.replace(/-?\d*\.\d+/g, (match) => {
    const n = Number(match);
    if (!Number.isFinite(n)) return match;
    const rounded = Math.round(n * factor) / factor;
    return String(rounded).replace(/^(-?)0\./, '$1.');
  });
}

export function optimizeSvg(
  rawSvg,
  {
    removeComments = true,
    removeMetadata = true,
    removeTitleDesc = false,
    removeEditorAttrs = true,
    roundDecimals = true,
    precision = 2,
    collapseWhitespace = true
  } = {}
) {
  const input = String(rawSvg ?? '').trim();
  if (!input) {
    return {
      optimized: '',
      originalBytes: 0,
      optimizedBytes: 0,
      savedBytes: 0,
      savedPercent: 0
    };
  }

  let out = input;
  // Strip XML declaration and DOCTYPE
  out = out.replace(/<\?xml[\s\S]*?\?>/gi, '');
  out = out.replace(/<!DOCTYPE[\s\S]*?>/gi, '');

  if (removeComments) {
    out = out.replace(/<!--[\s\S]*?-->/g, '');
  }
  if (removeMetadata) {
    out = out.replace(/<metadata[\s\S]*?<\/metadata>/gi, '');
    out = out.replace(/<sodipodi:namedview[\s\S]*?(?:\/>|<\/sodipodi:namedview>)/gi, '');
  }
  if (removeTitleDesc) {
    out = out.replace(/<(title|desc)[\s\S]*?<\/\1>/gi, '');
  }
  if (removeEditorAttrs) {
    out = out.replace(/\s+(?:xmlns:)?(?:inkscape|sodipodi|sketch|serif|vectornator|illustrator):[a-zA-Z0-9_-]+="[^"]*"/gi, '');
    out = out.replace(/\s+data-name="[^"]*"/gi, '');
    out = out.replace(/\s+enable-background="[^"]*"/gi, '');
  }

  // Remove empty <g> and empty <defs></defs>
  out = out.replace(/<defs>\s*<\/defs>/gi, '');
  out = out.replace(/<g(?:\s+[^>]*)?>\s*<\/g>/gi, '');

  if (roundDecimals) {
    out = out.replace(/\b(d|points|viewBox|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height|stroke-width)="([^"]*)"/gi, (_, attr, val) => {
      return `${attr}="${roundNumbersInText(val, precision)}"`;
    });
  }

  if (collapseWhitespace) {
    out = out
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+\/>/g, '/>')
      .replace(/\s+>/g, '>')
      .trim();
  }

  const encoder = new TextEncoder();
  const originalBytes = encoder.encode(input).length;
  const optimizedBytes = encoder.encode(out).length;
  const savedBytes = Math.max(0, originalBytes - optimizedBytes);
  const savedPercent = originalBytes > 0 ? Number(((savedBytes / originalBytes) * 100).toFixed(1)) : 0;

  return {
    optimized: out,
    originalBytes,
    optimizedBytes,
    savedBytes,
    savedPercent
  };
}

export function svgToDataUri(svg) {
  const clean = String(svg ?? '').trim();
  if (!clean) return '';
  const encoded = encodeURIComponent(clean)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22')
    .replace(/%20/g, ' ')
    .replace(/%3D/g, '=')
    .replace(/%3A/g, ':')
    .replace(/%2F/g, '/');
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

export function svgToCssBackground(svg) {
  const uri = svgToDataUri(svg);
  return uri ? `background-image: url("${uri}");` : '';
}

export function svgToBase64Uri(svg) {
  const clean = String(svg ?? '').trim();
  if (!clean) return '';
  return `data:image/svg+xml;base64,${utf8ToBase64(clean)}`;
}

export function svgToReactJsx(svg, componentName = 'CustomIcon') {
  const clean = String(svg ?? '').trim();
  if (!clean) return '';

  const jsxAttrs = clean
    .replace(/\bclass=/g, 'className=')
    .replace(/\bfor=/g, 'htmlFor=')
    .replace(/\b([a-z]+)-([a-z])/gi, (full, a, b) => {
      // Preserve data-* and aria-* attributes in JSX
      if (a === 'data' || a === 'aria') return full;
      return `${a}${b.toUpperCase()}`;
    })
    .replace(/xmlns:xlink=/g, 'xmlnsXlink=')
    .replace(/xlink:href=/g, 'xlinkHref=')
    .replace(/<svg\b([^>]*)>/i, (_, attrs) => `<svg${attrs} {...props}>`);

  return `export function ${componentName}(props) {\n  return (\n    ${jsxAttrs}\n  );\n}`;
}
