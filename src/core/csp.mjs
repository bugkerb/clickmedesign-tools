/**
 * HTTP Security Headers & Content-Security-Policy (CSP) Generator
 */

export function buildCspDirectiveString({
  defaultSrc = "'self'",
  scriptSrc = "'self'",
  styleSrc = "'self' 'unsafe-inline'",
  imgSrc = "'self' data: https:",
  connectSrc = "'self'",
  fontSrc = "'self' data:",
  frameAncestors = "'none'",
  objectSrc = "'none'",
  upgradeInsecure = true
} = {}) {
  const parts = [
    `default-src ${defaultSrc}`,
    `script-src ${scriptSrc}`,
    `style-src ${styleSrc}`,
    `img-src ${imgSrc}`,
    `connect-src ${connectSrc}`,
    `font-src ${fontSrc}`,
    `object-src ${objectSrc}`,
    `frame-ancestors ${frameAncestors}`
  ];
  if (upgradeInsecure) parts.push('upgrade-insecure-requests');
  return parts.join('; ');
}

export function buildSecurityHeadersBundle(opts = {}) {
  const csp = buildCspDirectiveString(opts);
  const hsts = opts.hsts !== false ? 'max-age=31536000; includeSubDomains; preload' : '';
  const xfo = opts.xFrameOptions || 'DENY';
  const referrer = opts.referrerPolicy || 'strict-origin-when-cross-origin';

  const headersObj = {
    'Content-Security-Policy': csp,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': xfo,
    'Referrer-Policy': referrer,
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
  };
  if (hsts) headersObj['Strict-Transport-Security'] = hsts;

  const cloudflare = [
    '/*',
    ...Object.entries(headersObj).map(([k, v]) => `  ${k}: ${v}`)
  ].join('\n');

  const nginx = Object.entries(headersObj)
    .map(([k, v]) => `add_header ${k} "${v}" always;`)
    .join('\n');

  const vercel = JSON.stringify(
    {
      headers: [
        {
          source: '/(.*)',
          headers: Object.entries(headersObj).map(([key, value]) => ({ key, value }))
        }
      ]
    },
    null,
    2
  );

  return { csp, headersObj, cloudflare, nginx, vercel };
}
