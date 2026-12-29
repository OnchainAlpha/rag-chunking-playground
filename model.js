const sampleDocument =
  "Partner onboarding starts with a short introduction and a shared project brief. Our weekly workshops cover wallet onboarding and product feedback. The workshop recording is available to partners for thirty days. For a recording request, contact the event coordinator. Each pilot ends with a review of the questions participants asked.";
function retrieve(text, query, size = 16, overlap = 4) {
  if (
    !Number.isSafeInteger(size) ||
    size < 1 ||
    !Number.isSafeInteger(overlap) ||
    overlap < 0 ||
    overlap >= size
  )
    throw new RangeError("Overlap must be smaller than the window.");
  const words = text.match(/\S+/gu) || [];
  const terms = (value) => new Set(value.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
  const required = terms(query);
  const chunks = [];
  let processed = 0;
  for (let i = 0; i < words.length; i += size - overlap) {
    const segment = words.slice(i, i + size);
    processed += segment.length;
    const content = segment.join(" ");
    const vocabulary = terms(content);
    const matched = [...required].filter((t) => vocabulary.has(t));
    chunks.push({ start: i + 1, end: i + segment.length, content, score: matched.length, matched });
    if (i + size >= words.length) break;
  }
  return {
    chunks: chunks.sort((a, b) => b.score - a.score || a.start - b.start),
    processed,
    words: words.length,
    queryTerms: required.size,
  };
}
if (typeof module !== "undefined") module.exports = { retrieve, sampleDocument };
