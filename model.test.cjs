const test = require("node:test");
const assert = require("node:assert/strict");
const { retrieve } = require("./model.js");
test("a final window is not repeated", () => {
  const r = retrieve("a b c d e", "D! d d", 3, 1);
  assert.equal(r.processed, 6);
  assert.equal(r.chunks.length, 2);
  assert.equal(r.chunks[0].start, 3);
  assert.equal(r.chunks[0].score, 1);
});
test("handles empty text and Unicode", () => {
  assert.equal(retrieve("  ", "query").words, 0);
  assert.equal(retrieve("démo Жизнь", "ДЕМО ЖИЗНЬ").chunks[0].score, 1);
});
test("overlap must allow progress", () => {
  for (const bad of [2, 3, -1, 1.5]) assert.throws(() => retrieve("a b", "a", 2, bad));
});
