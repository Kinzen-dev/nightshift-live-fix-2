import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastItem } from './last.ts';

// Reproduces Sentry error: TypeError: Cannot read properties of undefined (reading 'toUpperCase')
// lastItem(['a', 'b', 'c']) returns undefined instead of 'c', so calling .toUpperCase()
// on the result throws the same TypeError seen in production.
test('lastItem returns the last element, usable by callers like .toUpperCase()', () => {
  const result = lastItem(['a', 'b', 'c']).toUpperCase();
  assert.equal(result, 'C');
});
