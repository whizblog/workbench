import test from 'node:test';
import assert from 'node:assert/strict';
import fixtures from '../content/fixtures.json' with { type: 'json' };
import { validateEntries } from '../lib/model.mjs';
test('fixtures form a valid, standalone published content collection', () =>
  assert.equal(validateEntries(fixtures).length, fixtures.length));
test('unknown content kinds fail before publication', () => {
  const bad = structuredClone(fixtures);
  bad[0].metadata.kind = 'unknown';
  assert.throws(() => validateEntries(bad), /kind/);
});
test('duplicate slugs fail before publication', () =>
  assert.throws(
    () => validateEntries([fixtures[0], fixtures[0]]),
    /Duplicate/,
  ));

test('invalid domain metadata cannot publish a misleading experience', () => {
  const bad = structuredClone(fixtures);
  bad[0].metadata.path = '/x?token=secret';
  assert.throws(() => validateEntries(bad));
});
