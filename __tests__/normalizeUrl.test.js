import assert from 'node:assert/strict';
import test from 'node:test';

import normalizeUrl from '../src/normalizeUrl.js';

test('normalizeUrl removes protocol, www prefix and trailing slash', () => {
  assert.equal(normalizeUrl('https://www.Hexlet.io/'), 'hexlet.io');
});

test('normalizeUrl normalizes case and preserves path', () => {
  assert.equal(normalizeUrl('HTTP://Example.com/Courses/'), 'example.com/courses');
});

test('normalizeUrl removes several trailing slashes', () => {
  assert.equal(normalizeUrl('https://www.example.org/docs///'), 'example.org/docs');
});
