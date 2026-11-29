/**
 * Multi-Resolution PNG-in-ICO Binary Encoder + Favicon Manifest / HTML Snippet Builder
 * Spec: Windows ICO header (6 bytes) + 16-byte ICONDIRENTRY per frame + raw PNG payloads.
 */

export function encodeIcoFromPngs(entries) {
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error('At least one PNG entry is required to build a .ico file');
  }

  const count = entries.length;
  const headerSize = 6 + count * 16;
  let totalSize = headerSize;
  for (const entry of entries) {
    if (!(entry.pngBytes instanceof Uint8Array) || entry.pngBytes.length < 8) {
      throw new Error('Each entry must provide valid PNG bytes as Uint8Array');
    }
    totalSize += entry.pngBytes.length;
  }

  const buffer = new ArrayBuffer(totalSize);
  const view = new DataView(buffer);
  const out = new Uint8Array(buffer);

  // ICONDIR header
  view.setUint16(0, 0, true); // Reserved: 0
  view.setUint16(2, 1, true); // Type: 1 = ICO
  view.setUint16(4, count, true); // Image count

  let dataOffset = headerSize;
  entries.forEach((entry, idx) => {
    const dirOffset = 6 + idx * 16;
    const widthByte = entry.width >= 256 ? 0 : entry.width & 0xff;
    const heightByte = entry.height >= 256 ? 0 : entry.height & 0xff;

    view.setUint8(dirOffset + 0, widthByte);
    view.setUint8(dirOffset + 1, heightByte);
    view.setUint8(dirOffset + 2, 0); // Color palette count (0 = truecolor)
    view.setUint8(dirOffset + 3, 0); // Reserved
    view.setUint16(dirOffset + 4, 1, true); // Color planes
    view.setUint16(dirOffset + 6, 32, true); // Bits per pixel
    view.setUint32(dirOffset + 8, entry.pngBytes.length, true); // Image size in bytes
    view.setUint32(dirOffset + 12, dataOffset, true); // Offset from start of file

    out.set(entry.pngBytes, dataOffset);
    dataOffset += entry.pngBytes.length;
  });

  return out;
}

export function generateWebManifest({
  name = 'My Web App',
  shortName = 'WebApp',
  themeColor = '#10b981',
  backgroundColor = '#090c12'
} = {}) {
  return JSON.stringify(
    {
      name,
      short_name: shortName,
      icons: [
        { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
      ],
      theme_color: themeColor,
      background_color: backgroundColor,
      display: 'standalone'
    },
    null,
    2
  );
}

export function generateFaviconHtml({ themeColor = '#10b981' } = {}) {
  return [
    `<link rel="icon" href="/favicon.ico" sizes="any" />`,
    `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
    `<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />`,
    `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    `<meta name="theme-color" content="${themeColor}" />`
  ].join('\n');
}
