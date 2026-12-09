import test from 'node:test';
import assert from 'node:assert/strict';
import { requestExample } from '../public/logic.js';
test('request samples are inert examples with placeholders and explicit methods', () => {
  for (const language of ['curl', 'javascript', 'python']) {
    const sample = requestExample(
      { method: 'POST', path: '/bookmarks' },
      language,
    );
    assert.match(sample, /YOUR_TOKEN/);
    assert.match(sample, /POST/);
    assert.match(sample, /api\.example\.test/);
    assert.match(sample, /Another useful thing/);
  }
});
test('unsupported or injected paths cannot become code examples', () => {
  assert.throws(
    () => requestExample({ method: 'GET', path: '/x";alert(1)' }),
    /Invalid/,
  );
  assert.throws(
    () => requestExample({ method: 'DELETE', path: '/bookmarks' }),
    /Invalid/,
  );
});

test('builder query values are encoded and shell bodies quote apostrophes and substitutions', () => {
  const get = requestExample({ method: 'GET', path: '/bookmarks' }, 'curl', {
    collection: 'a & b',
    limit: '2',
  });
  assert.match(get, /collection=a\+%26\+b&limit=2/);
  const post = requestExample({ method: 'POST', path: '/bookmarks' }, 'curl', {
    title: "reader's $(echo no)",
    url: 'https://example.org',
  });
  assert.ok(post.includes("'\"'\"'"));
  assert.ok(post.includes('$(echo no)'));
});
