/**
 * Pure-JS LCS Line Diff Engine & Unified Patch Generator
 */

export function computeLineDiff(leftText, rightText, { ignoreWhitespace = false } = {}) {
  const aLines = String(leftText ?? '').split(/\r?\n/);
  const bLines = String(rightText ?? '').split(/\r?\n/);

  const norm = (s) => (ignoreWhitespace ? s.trim().replace(/\s+/g, ' ') : s);
  const m = aLines.length;
  const n = bLines.length;

  // DP table for LCS
  const dp = Array.from({ length: m + 1 }, () => new Uint32Array(n + 1));
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (norm(aLines[i]) === norm(bLines[j])) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const hunks = [];
  let i = 0;
  let j = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  while (i < m && j < n) {
    if (norm(aLines[i]) === norm(bLines[j])) {
      hunks.push({ type: 'same', lineA: i + 1, lineB: j + 1, text: bLines[j] });
      unchanged += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      hunks.push({ type: 'del', lineA: i + 1, lineB: null, text: aLines[i] });
      removed += 1;
      i += 1;
    } else {
      hunks.push({ type: 'add', lineA: null, lineB: j + 1, text: bLines[j] });
      added += 1;
      j += 1;
    }
  }
  while (i < m) {
    hunks.push({ type: 'del', lineA: i + 1, lineB: null, text: aLines[i] });
    removed += 1;
    i += 1;
  }
  while (j < n) {
    hunks.push({ type: 'add', lineA: null, lineB: j + 1, text: bLines[j] });
    added += 1;
    j += 1;
  }

  const patch = [
    '--- a/original.txt',
    '+++ b/modified.txt',
    `@@ -1,${m} +1,${n} @@`,
    ...hunks.map((h) => `${h.type === 'add' ? '+' : h.type === 'del' ? '-' : ' '}${h.text}`)
  ].join('\n');

  return { hunks, added, removed, unchanged, patch };
}
