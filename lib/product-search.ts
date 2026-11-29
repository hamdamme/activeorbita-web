import type { Product } from "../app/data/products";

// Buyers commonly enter grades as either 15W40 or 15W-40.
function normalize(value: string) {
  return value.toLowerCase().replace(/(\d+)\s*w\s*[-–]?\s*(\d+)/g, "$1w$2");
}

export function matchesProductSearch(product: Product, query: string) {
  const searchable = normalize([
    product.name, product.brand, product.sku, product.selectionCode,
    product.category, product.subcategory, product.viscosity, product.packaging,
    product.unitSize, product.format,
    ...(product.packages ?? []).flatMap((item) => [item.label, item.manufacturerPartNumber]),
  ].filter(Boolean).join(" "));
  return normalize(query).trim().split(/\s+/).every((word) => searchable.includes(word));
}

export const emptyCatalogFilters = { search: "", category: "", brand: "", subcategory: "", viscosity: "" };
export type CatalogFilters = typeof emptyCatalogFilters;

export function updateCatalogFilters(filters: CatalogFilters, key: keyof CatalogFilters, value: string): CatalogFilters {
  // A category switch must not retain an incompatible oil grade, brand or type.
  return key === "category"
    ? { ...emptyCatalogFilters, search: filters.search, category: value }
    : { ...filters, [key]: value };
}

export function catalogOptions(products: Product[], category: string) {
  const scoped = products.filter((product) => !category || product.category === category);
  return {
    brands: [...new Set(scoped.map((product) => product.brand || "Other products"))].sort(),
    subcategories: [...new Set(scoped.map((product) => product.subcategory))].sort(),
    viscosities: [...new Set(scoped.flatMap((product) => product.viscosity ? [product.viscosity] : []))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
  };
}

export function filterCatalog(products: Product[], filters: CatalogFilters) {
  return products.filter((product) => matchesProductSearch(product, filters.search)
    && (!filters.category || product.category === filters.category)
    && (!filters.brand || (product.brand || "Other products") === filters.brand)
    && (!filters.subcategory || product.subcategory === filters.subcategory)
    && (!filters.viscosity || product.viscosity === filters.viscosity));
}
