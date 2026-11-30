import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { matchesProductSearch } from '../lib/product-search.ts';
const products = JSON.parse(readFileSync(new URL('../app/data/branded-products.json', import.meta.url), 'utf8'));

test('diesel buyers can find pails and drums using either viscosity spelling', () => {
  for (const brand of ['Mobil', 'Everest', 'Shell']) {
    const compact = products.filter(p => matchesProductSearch(p, `${brand} 15w40 drum`));
    const hyphenated = products.filter(p => matchesProductSearch(p, `${brand} 15W-40 drum`));
    assert.ok(compact.length > 0, `${brand} drum should be found`);
    assert.deepEqual(compact, hyphenated);
    assert.ok(products.some(p => matchesProductSearch(p, `${brand} 15w40 pail`)));
  }
});
test('manufacturer package numbers find their products', () => {
  for (const product of products) for (const pack of product.packages ?? []) {
    if (pack.manufacturerPartNumber) assert.ok(matchesProductSearch(product, pack.manufacturerPartNumber));
  }
});
test('search requires every word and accepts empty searches', () => {
  assert.ok(products.every(p => matchesProductSearch(p, '  ')));
  assert.ok(products.every(p => !matchesProductSearch(p, 'nonexistent-product-987xyz')));
  assert.ok(products.some(p => matchesProductSearch(p, 'crest')));
});

test('switching from diesel filters to personal care clears incompatible facets but keeps the query', async () => {
  const { updateCatalogFilters, emptyCatalogFilters, filterCatalog, catalogOptions } = await import('../lib/product-search.ts');
  const diesel = { ...emptyCatalogFilters, category: 'Motor Oil & Transmission Fluids', brand: 'Shell', viscosity: '15W-40', subcategory: 'Diesel Engine Oils', search: 'crest' };
  const next = updateCatalogFilters(diesel, 'category', 'General Merchandise');
  assert.equal(next.search, 'crest');
  assert.equal(next.brand, '');
  assert.equal(next.viscosity, '');
  assert.equal(next.subcategory, '');
  assert.ok(filterCatalog(products, next).length > 0);
  assert.ok(filterCatalog(products, next).every(p => p.brand === 'Crest'));
  const options = catalogOptions(products, next.category);
  assert.deepEqual(options.viscosities, []);
  assert.ok(!options.brands.includes('Shell'));
});

test('catalog combines brand, oil grade and package search and can be reset', async () => {
  const { emptyCatalogFilters, filterCatalog, updateCatalogFilters } = await import('../lib/product-search.ts');
  let filters = updateCatalogFilters(emptyCatalogFilters, 'category', 'Motor Oil & Transmission Fluids');
  filters = updateCatalogFilters(filters, 'brand', 'Shell');
  filters = updateCatalogFilters(filters, 'viscosity', '15W-40');
  filters = updateCatalogFilters(filters, 'search', 'pail');
  const matches = filterCatalog(products, filters);
  assert.ok(matches.length > 0);
  assert.ok(matches.every(p => p.brand === 'Shell' && p.viscosity === '15W-40' && p.packages.some(pack => /pail/i.test(pack.label))));
  assert.equal(filterCatalog(products, emptyCatalogFilters).length, products.length);
  assert.equal(filterCatalog(products, { ...emptyCatalogFilters, search: 'nonexistent-product-987xyz' }).length, 0);
});
