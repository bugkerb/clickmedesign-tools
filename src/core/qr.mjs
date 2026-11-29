/**
 * Pure-JS ISO/IEC 18004 QR Code Generator (Byte Mode, Versions 1–14, ECC L/M/Q/H)
 * Zero external dependencies. Verified by jsQR decode tests.
 */

const ALIGNMENT_POSITIONS = {
  1: [],
  2: [6, 18],
  3: [6, 22],
  4: [6, 26],
  5: [6, 30],
  6: [6, 34],
  7: [6, 22, 38],
  8: [6, 24, 42],
  9: [6, 26, 46],
  10: [6, 28, 50],
  11: [6, 30, 54],
  12: [6, 32, 58],
  13: [6, 34, 62],
  14: [6, 26, 46, 66]
};

// [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
const EC_TABLE = {
  L: {
    1: [7, 1, 19, 0, 0],
    2: [10, 1, 34, 0, 0],
    3: [15, 1, 55, 0, 0],
    4: [20, 1, 80, 0, 0],
    5: [26, 1, 108, 0, 0],
    6: [18, 2, 68, 0, 0],
    7: [20, 2, 78, 0, 0],
    8: [24, 2, 97, 0, 0],
    9: [30, 2, 116, 0, 0],
    10: [18, 2, 68, 2, 69],
    11: [20, 4, 81, 0, 0],
    12: [24, 2, 92, 2, 93],
    13: [26, 4, 107, 0, 0],
    14: [30, 3, 115, 1, 116]
  },
  M: {
    1: [10, 1, 16, 0, 0],
    2: [16, 1, 28, 0, 0],
    3: [26, 1, 44, 0, 0],
    4: [18, 2, 32, 0, 0],
    5: [24, 2, 43, 0, 0],
    6: [16, 4, 27, 0, 0],
    7: [18, 4, 31, 0, 0],
    8: [22, 2, 38, 2, 39],
    9: [22, 3, 36, 2, 37],
    10: [26, 4, 43, 1, 44],
    11: [30, 1, 50, 4, 51],
    12: [22, 6, 36, 2, 37],
    13: [22, 8, 37, 1, 38],
    14: [24, 4, 40, 5, 41]
  },
  Q: {
    1: [13, 1, 13, 0, 0],
    2: [22, 1, 22, 0, 0],
    3: [18, 2, 17, 0, 0],
    4: [26, 2, 24, 0, 0],
    5: [18, 2, 15, 2, 16],
    6: [24, 4, 19, 0, 0],
    7: [18, 2, 14, 4, 15],
    8: [22, 4, 18, 2, 19],
    9: [20, 4, 16, 4, 17],
    10: [24, 6, 19, 2, 20],
    11: [28, 4, 22, 4, 23],
    12: [26, 4, 20, 6, 21],
    13: [24, 8, 20, 4, 21],
    14: [20, 11, 16, 5, 17]
  },
  H: {
    1: [17, 1, 9, 0, 0],
    2: [28, 1, 16, 0, 0],
    3: [22, 2, 13, 0, 0],
    4: [16, 4, 9, 0, 0],
    5: [22, 2, 11, 2, 12],
    6: [28, 4, 15, 0, 0],
    7: [26, 4, 13, 1, 14],
    8: [26, 4, 14, 2, 15],
    9: [24, 4, 12, 4, 13],
    10: [28, 6, 15, 2, 16],
    11: [24, 3, 12, 8, 13],
    12: [28, 7, 14, 4, 15],
    13: [22, 12, 11, 4, 12],
    14: [24, 11, 12, 5, 13]
  }
};

const ECC_BITS = { L: 1, M: 0, Q: 3, H: 2 };

// GF(256) log/exp tables with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const rem = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i += 1) {
    const factor = data[i] ^ rem[0];
    rem.copyWithin(0, 1);
    rem[ecCount - 1] = 0;
    for (let j = 0; j < ecCount; j += 1) {
      rem[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return rem;
}

function selectVersion(byteLen, ecc) {
  const table = EC_TABLE[ecc] || EC_TABLE.M;
  for (let v = 1; v <= 14; v += 1) {
    const [, g1b, g1d, g2b, g2d] = table[v];
    const totalDataCodewords = g1b * g1d + g2b * g2d;
    const countBits = v <= 9 ? 8 : 16;
    const overheadBits = 4 + countBits + 4; // mode(4) + count + terminator(up to 4)
    const capacityBytes = Math.floor((totalDataCodewords * 8 - (4 + countBits)) / 8);
    if (byteLen <= capacityBytes && totalDataCodewords * 8 >= 4 + countBits + byteLen * 8) {
      return v;
    }
    void overheadBits;
  }
  throw new Error('Text exceeds supported QR code length (max Version 14).');
}

function buildCodewords(bytes, version, ecc) {
  const [ecPerBlock, g1b, g1d, g2b, g2d] = EC_TABLE[ecc][version];
  const totalDataCodewords = g1b * g1d + g2b * g2d;
  const countBits = version <= 9 ? 8 : 16;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >>> i) & 1);
    }
  };

  // Mode: Byte (0100)
  pushBits(0b0100, 4);
  pushBits(bytes.length, countBits);
  for (const b of bytes) pushBits(b, 8);

  const maxBits = totalDataCodewords * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  pushBits(0, termLen);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCodewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j += 1) val = (val << 1) | bits[i + j];
    dataCodewords.push(val);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataCodewords.length < totalDataCodewords) {
    dataCodewords.push(padBytes[padIdx % 2]);
    padIdx += 1;
  }

  // Split into RS blocks
  const dataBlocks = [];
  const ecBlocks = [];
  let cursor = 0;
  for (let b = 0; b < g1b; b += 1) {
    const slice = dataCodewords.slice(cursor, cursor + g1d);
    cursor += g1d;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEc(slice, ecPerBlock));
  }
  for (let b = 0; b < g2b; b += 1) {
    const slice = dataCodewords.slice(cursor, cursor + g2d);
    cursor += g2d;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEc(slice, ecPerBlock));
  }

  // Interleave data codewords, then EC codewords
  const interleaved = [];
  const maxDataLen = Math.max(g1d, g2d);
  for (let i = 0; i < maxDataLen; i += 1) {
    for (const blk of dataBlocks) {
      if (i < blk.length) interleaved.push(blk[i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i += 1) {
    for (const ecBlk of ecBlocks) {
      interleaved.push(ecBlk[i]);
    }
  }

  return interleaved;
}

function bchFormatBits(ecc, mask) {
  const data = (ECC_BITS[ecc] << 3) | mask;
  let d = data << 10;
  const poly = 0x537;
  for (let i = 14; i >= 10; i -= 1) {
    if ((d >>> i) & 1) d ^= poly << (i - 10);
  }
  return ((data << 10) | d) ^ 0x5412;
}

function bchVersionBits(version) {
  let d = version << 12;
  const poly = 0x1f25;
  for (let i = 17; i >= 12; i -= 1) {
    if ((d >>> i) & 1) d ^= poly << (i - 12);
  }
  return (version << 12) | d;
}

function createMatrix(version) {
  const size = 17 + version * 4;
  const modules = Array.from({ length: size }, () => new Int8Array(size));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r, c, val) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      modules[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    }
  };

  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const isCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunc(r, c, inOuter && (isBorder || isCenter) ? 1 : 0);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    setFunc(6, i, i % 2 === 0 ? 1 : 0);
    setFunc(i, 6, i % 2 === 0 ? 1 : 0);
  }

  // Alignment patterns (skip only the 3 finder corners)
  const pos = ALIGNMENT_POSITIONS[version] || [];
  const last = pos[pos.length - 1];
  for (const r of pos) {
    for (const c of pos) {
      if ((r === pos[0] && c === pos[0]) || (r === pos[0] && c === last) || (r === last && c === pos[0])) {
        continue;
      }
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
          setFunc(r + dr, c + dc, dark ? 1 : 0);
        }
      }
    }
  }

  // Reserve format info cells (around finders) + dark module
  for (let i = 0; i <= 8; i += 1) {
    if (i !== 6) {
      setFunc(8, i, 0);
      setFunc(i, 8, 0);
    }
  }
  for (let i = 0; i < 8; i += 1) {
    setFunc(8, size - 1 - i, 0);
  }
  for (let i = 0; i < 7; i += 1) {
    setFunc(size - 1 - i, 8, 0);
  }
  setFunc(size - 8, 8, 1); // Dark module

  // Version info (version >= 7)
  if (version >= 7) {
    const vBits = bchVersionBits(version);
    for (let i = 0; i < 18; i += 1) {
      const bit = (vBits >>> i) & 1;
      const a = Math.floor(i / 3);
      const b = (i % 3) + size - 11;
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  return { size, modules, isFunc };
}

function applyFormatInfo(modules, size, ecc, mask) {
  const fmt = bchFormatBits(ecc, mask);
  for (let i = 0; i < 15; i += 1) {
    const bit = (fmt >>> i) & 1;
    // First copy around top-left finder
    if (i < 6) {
      modules[i][8] = bit;
    } else if (i === 6) {
      modules[7][8] = bit;
    } else if (i === 7) {
      modules[8][8] = bit;
    } else if (i === 8) {
      modules[8][7] = bit;
    } else {
      modules[8][14 - i] = bit;
    }

    // Second copy at bottom-left and top-right
    if (i < 8) {
      modules[8][size - 1 - i] = bit;
    } else {
      modules[size - 15 + i][8] = bit;
    }
  }
}

const MASK_FNS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
];

function placeDataAndMask(base, codewords, maskId) {
  const { size, modules: baseMod, isFunc } = base;
  const modules = baseMod.map((row) => new Int8Array(row));
  const maskFn = MASK_FNS[maskId];

  const bitStream = [];
  for (const cw of codewords) {
    for (let i = 7; i >= 0; i -= 1) {
      bitStream.push((cw >>> i) & 1);
    }
  }

  let bitIdx = 0;
  let upward = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    for (let step = 0; step < size; step += 1) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc += 1) {
        const c = col - dc;
        if (isFunc[r][c]) continue;
        const bit = bitIdx < bitStream.length ? bitStream[bitIdx] : 0;
        bitIdx += 1;
        modules[r][c] = maskFn(r, c) ? bit ^ 1 : bit;
      }
    }
    upward = !upward;
  }
  return modules;
}

function penaltyScore(modules, size) {
  let score = 0;
  // Rule 1: adjacent same-color modules in row/col
  for (let r = 0; r < size; r += 1) {
    let runLen = 1;
    for (let c = 1; c < size; c += 1) {
      if (modules[r][c] === modules[r][c - 1]) {
        runLen += 1;
        if (runLen === 5) score += 3;
        else if (runLen > 5) score += 1;
      } else {
        runLen = 1;
      }
    }
  }
  for (let c = 0; c < size; c += 1) {
    let runLen = 1;
    for (let r = 1; r < size; r += 1) {
      if (modules[r][c] === modules[r - 1][c]) {
        runLen += 1;
        if (runLen === 5) score += 3;
        else if (runLen > 5) score += 1;
      } else {
        runLen = 1;
      }
    }
  }
  // Rule 2: 2x2 blocks
  for (let r = 0; r < size - 1; r += 1) {
    for (let c = 0; c < size - 1; c += 1) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        score += 3;
      }
    }
  }
  // Rule 3: finder-like pattern 1011101 with 4 light
  const matchPattern = (arr) => {
    let hits = 0;
    for (let i = 0; i <= arr.length - 11; i += 1) {
      const p1 =
        arr[i] === 1 &&
        arr[i + 1] === 0 &&
        arr[i + 2] === 1 &&
        arr[i + 3] === 1 &&
        arr[i + 4] === 1 &&
        arr[i + 5] === 0 &&
        arr[i + 6] === 1 &&
        arr[i + 7] === 0 &&
        arr[i + 8] === 0 &&
        arr[i + 9] === 0 &&
        arr[i + 10] === 0;
      const p2 =
        arr[i] === 0 &&
        arr[i + 1] === 0 &&
        arr[i + 2] === 0 &&
        arr[i + 3] === 0 &&
        arr[i + 4] === 1 &&
        arr[i + 5] === 0 &&
        arr[i + 6] === 1 &&
        arr[i + 7] === 1 &&
        arr[i + 8] === 1 &&
        arr[i + 9] === 0 &&
        arr[i + 10] === 1;
      if (p1 || p2) hits += 1;
    }
    return hits;
  };
  for (let r = 0; r < size; r += 1) score += matchPattern(modules[r]) * 40;
  for (let c = 0; c < size; c += 1) {
    const col = Array.from({ length: size }, (_, r) => modules[r][c]);
    score += matchPattern(col) * 40;
  }
  // Rule 4: dark ratio balance
  let dark = 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) dark += modules[r][c];
  }
  const pct = (dark * 100) / (size * size);
  score += Math.floor(Math.abs(pct - 50) / 5) * 10;
  return score;
}

export function generateQrMatrix(text, ecc = 'M') {
  const level = ['L', 'M', 'Q', 'H'].includes(ecc) ? ecc : 'M';
  const bytes = new TextEncoder().encode(String(text ?? ''));
  if (bytes.length === 0) throw new Error('QR payload cannot be empty');

  const version = selectVersion(bytes.length, level);
  const codewords = buildCodewords(bytes, version, level);
  const base = createMatrix(version);

  let bestMask = 0;
  let bestScore = Infinity;
  let bestModules = null;

  for (let mask = 0; mask < 8; mask += 1) {
    const candidate = placeDataAndMask(base, codewords, mask);
    applyFormatInfo(candidate, base.size, level, mask);
    const sc = penaltyScore(candidate, base.size);
    if (sc < bestScore) {
      bestScore = sc;
      bestMask = mask;
      bestModules = candidate;
    }
  }

  return {
    version,
    ecc: level,
    mask: bestMask,
    size: base.size,
    modules: bestModules
  };
}

export function qrMatrixToSvg(qr, { fg = '#0f172a', bg = '#ffffff', margin = 4, pixelSize = 256 } = {}) {
  const total = qr.size + margin * 2;
  const paths = [];
  for (let r = 0; r < qr.size; r += 1) {
    for (let c = 0; c < qr.size; c += 1) {
      if (qr.modules[r][c]) {
        paths.push(`M${c + margin},${r + margin}h1v1h-1z`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${pixelSize}" height="${pixelSize}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${bg}"/><path d="${paths.join('')}" fill="${fg}"/></svg>`;
}
