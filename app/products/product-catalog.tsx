"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Product, ProductCategory } from "@/app/data/products";
import { catalogOptions, emptyCatalogFilters, filterCatalog, updateCatalogFilters, type CatalogFilters } from "@/lib/product-search";
import { useQuoteBasket } from "@/app/quote/basket-store";
import ProductCard from "./product-card";

const pageSize = 24;
const categoryLabels: Record<ProductCategory, string> = {
  "Motor Oil & Transmission Fluids": "Motor oils & fluids",
  "Auto Parts": "Truck & auto parts",
  "General Merchandise": "Personal care & essentials",
};

export default function ProductCatalog({ products }: { products: Product[] }) {
  const [filters, setFilters] = useState(emptyCatalogFilters);
  const [limit, setLimit] = useState(pageSize);
  const [showFilters, setShowFilters] = useState(false);
  const advancedId = useId();
  const { ready } = useQuoteBasket();
  const categories = (Object.keys(categoryLabels) as ProductCategory[]).filter((category) => products.some((product) => product.category === category));
  const { brands, subcategories, viscosities } = catalogOptions(products, filters.category);
  const filtered = filterCatalog(products, filters);
  const advancedCount = Number(Boolean(filters.subcategory)) + Number(Boolean(filters.viscosity));
  const hasFilters = Object.values(filters).some(Boolean);
  const shown = Math.min(limit, filtered.length);

  function update(key: keyof CatalogFilters, value: string) {
    setFilters((current) => updateCatalogFilters(current, key, value));
    setLimit(pageSize);
  }

  function clearFilters() {
    setFilters(emptyCatalogFilters);
    setLimit(pageSize);
  }

  const fieldClass = "mt-2 block min-h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-base text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:text-sm";
  const categoryClass = "min-h-11 rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-neutral-500 aria-pressed:border-neutral-900 aria-pressed:bg-neutral-900 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

  return (
    <>
      {categories.length > 1 && <div role="group" aria-label="Product categories" className="mb-6 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!filters.category} onClick={() => update("category", "")} className={categoryClass}>All products <span className="ml-1 tabular-nums opacity-75">{products.length}</span></button>
        {categories.map((category) => <button key={category} type="button" aria-pressed={filters.category === category} onClick={() => update("category", category)} className={categoryClass}>{categoryLabels[category]} <span className="ml-1 tabular-nums opacity-75">{products.filter((product) => product.category === category).length}</span></button>)}
      </div>}

      <div className="mb-6 border-b border-neutral-200 pb-5">
        <div className="flex flex-wrap items-end gap-3">
          <label className="w-full text-sm font-medium text-neutral-700 md:w-auto md:min-w-64 md:flex-1">
            Search products
            <input type="search" placeholder="Search by name, brand, SKU or oil grade" value={filters.search} onChange={(event) => update("search", event.target.value)} className={fieldClass} />
          </label>
          {brands.length > 1 && <label className="min-w-36 flex-1 text-sm font-medium text-neutral-700 md:max-w-52">
            Brand
            <select value={filters.brand} onChange={(event) => update("brand", event.target.value)} className={fieldClass}>
              <option value="">All brands</option>
              {brands.map((brand) => <option key={brand}>{brand}</option>)}
            </select>
          </label>}
          <button type="button" aria-expanded={showFilters} aria-controls={advancedId} onClick={() => setShowFilters((current) => !current)} className="min-h-11 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-medium hover:bg-neutral-50">
            {showFilters ? "Hide filters" : "More filters"}{advancedCount > 0 ? ` (${advancedCount})` : ""}
          </button>
        </div>
        <div id={advancedId} hidden={!showFilters} className="mt-4 grid gap-4 rounded-lg bg-neutral-50 p-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-neutral-700">Product type
            <select value={filters.subcategory} onChange={(event) => update("subcategory", event.target.value)} className={fieldClass}>
              <option value="">All types</option>
              {subcategories.map((subcategory) => <option key={subcategory}>{subcategory}</option>)}
            </select>
          </label>
          {viscosities.length > 0 && <label className="text-sm font-medium text-neutral-700">Viscosity
            <select value={filters.viscosity} onChange={(event) => update("viscosity", event.target.value)} className={fieldClass}>
              <option value="">All viscosities</option>
              {viscosities.map((viscosity) => <option key={viscosity}>{viscosity}</option>)}
            </select>
          </label>}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
          <p role="status" className="text-neutral-600">Showing {shown} of {filtered.length} {filtered.length === 1 ? "product" : "products"}</p>
          <div className="flex items-center gap-4">
            {hasFilters && <button type="button" onClick={clearFilters} className="min-h-11 font-medium underline underline-offset-4">Clear filters</button>}
            <Link href="/quote" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">Review quote list →</Link>
          </div>
        </div>
        <p className="mt-1 text-xs leading-5 text-neutral-500">Add one unit or selected package at a time, then adjust quantities in your quote list. Pricing and availability are confirmed with your quote.</p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 px-6 py-12 text-center">
          <h3 className="text-xl font-semibold">No matching products</h3>
          <p className="mt-3 text-neutral-600">Try another search or reset your filters.</p>
          <button type="button" onClick={clearFilters} className="mt-5 rounded-lg bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700">Clear filters</button>
          <Link href="/contact" className="mt-4 block text-sm font-medium underline underline-offset-4">Ask us about a product you need</Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, limit).map((product) => <ProductCard key={product.id} product={product} ready={ready} />)}
        </div>
      )}
      {filtered.length > limit && <div className="mt-10 text-center"><button type="button" onClick={() => setLimit((current) => current + pageSize)} className="min-h-11 rounded-lg border border-neutral-300 px-6 py-3 text-sm font-medium transition hover:bg-neutral-100">Show more products ({filtered.length - limit} remaining)</button></div>}
    </>
  );
}
