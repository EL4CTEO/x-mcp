import test from 'node:test';
import assert from 'node:assert/strict';
import { countTerms } from './terms.mjs';

test('counts posts, not repeats, in first-seen order', () => {
  assert.deepEqual(countTerms(['Rust and rust', 'and MCP']), [['rust', 1], ['and', 2], ['mcp', 1]]);
});
test('handles empty input', () => {
  assert.deepEqual(countTerms([]), []);
  assert.deepEqual(countTerms(['']), []);
});
