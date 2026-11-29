/**
 * Word Counter, Reading Time & SEO Keyword Density Analyzer
 */

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'if', 'then', 'else', 'of', 'for', 'to', 'in', 'on', 'at', 'by', 'with',
  'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did',
  'it', 'its', 'this', 'that', 'these', 'those', 'you', 'your', 'we', 'our', 'they', 'their', 'can', 'will'
]);

export function analyzeTextStats(rawText, { ignoreStopWords = true } = {}) {
  const text = String(rawText ?? '');
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s+/g, '').length;
  const lines = text ? text.split(/\r?\n/).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0).length
    : 0;

  const readingSec = Math.ceil((words.length / 225) * 60);
  const speakingSec = Math.ceil((words.length / 135) * 60);

  const tokens = words
    .map((w) => w.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, ''))
    .filter((w) => w.length >= 2 && (!ignoreStopWords || !STOP_WORDS.has(w)));

  const unigrams = new Map();
  for (const t of tokens) {
    unigrams.set(t, (unigrams.get(t) || 0) + 1);
  }

  const topKeywords = Array.from(unigrams.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 12)
    .map(([term, count]) => ({
      term,
      count,
      density: words.length > 0 ? Number(((count / words.length) * 100).toFixed(2)) : 0
    }));

  return {
    words: words.length,
    chars,
    charsNoSpaces,
    lines,
    paragraphs,
    sentences,
    readingMinutes: Math.max(words.length > 0 ? 1 : 0, Math.round(readingSec / 60)),
    readingLabel: words.length === 0 ? '0s' : readingSec < 60 ? `${readingSec}s` : `${Math.ceil(readingSec / 60)} min`,
    speakingLabel: words.length === 0 ? '0s' : speakingSec < 60 ? `${speakingSec}s` : `${Math.ceil(speakingSec / 60)} min`,
    topKeywords
  };
}
