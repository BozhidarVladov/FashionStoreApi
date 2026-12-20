import test from 'node:test';
import assert from 'node:assert/strict';
import { preferredSize, productImages, stockFor } from '../src/productOptions.js';

test('stock is never negative and defaults to zero', () => {
  const product = { stockBySize: { S: 3, M: -1 } };
  assert.equal(stockFor(product, 'S'), 3);
  assert.equal(stockFor(product, 'M'), 0);
  assert.equal(stockFor(product, 'L'), 0);
});

test('the preferred size is available', () => {
  const product = { sizes: ['S', 'M', 'L'] };
  assert.equal(preferredSize(product, size => ({ S: 2, M: 1, L: 0 })[size]), 'M');
  assert.equal(preferredSize(product, size => size === 'L' ? 1 : 0), 'L');
  assert.equal(preferredSize(product, () => 0), '');
});

test('gallery preserves the primary image and removes duplicates', () => {
  assert.deepEqual(productImages({ image: 'front', imageUrls: ['back', 'front'] }), ['front', 'back']);
});
