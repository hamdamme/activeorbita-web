"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/app/data/products";
import { addQuoteItem } from "@/app/quote/basket-store";
import ProductImage from "./product-image";

export default function ProductCard({ product, ready }: { product: Product; ready: boolean }) {
  const [packageId, setPackageId] = useState("");
  const [feedback, setFeedback] = useState("");
  const hasPackages = Boolean(product.packages?.length);
  const detailUrl = `/products/${product.slug}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <Link href={detailUrl} aria-label={`View ${product.name}`} className="block focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-neutral-900">
        <ProductImage product={product} catalog />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">{product.brand || product.subcategory}</p>
        <h3 className="mt-2 text-base font-semibold leading-6 text-neutral-900"><Link href={detailUrl} className="hover:underline">{product.name}</Link></h3>
        <p className="mt-2 text-sm leading-6 text-neutral-600">{product.shortDescription}</p>
        {product.sku && <p className="mt-3 text-xs text-neutral-500">SKU: {product.sku}</p>}
        <form className="mt-auto pt-5" onSubmit={(event) => {
          event.preventDefault();
          if (!ready || (hasPackages && !product.packages?.some((option) => option.id === packageId))) return;
          const added = addQuoteItem({ slug: product.slug, packageId, quantity: 1, unit: hasPackages ? "packages" : "units" });
          setFeedback(added ? `Added 1 ${hasPackages ? "package" : "unit"} to your quote list.` : "Quote list limit reached. Review your list to adjust quantities.");
        }}>
          {hasPackages && <label className="mb-3 block text-xs font-medium text-neutral-700">
            Package<span className="sr-only"> for {product.name}</span>
            <select required value={packageId} onChange={(event) => { setPackageId(event.target.value); setFeedback(""); }} className="mt-2 block min-h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-neutral-900 sm:text-sm">
              <option value="">Choose package</option>
              {product.packages?.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </select>
          </label>}
          <div className="flex items-center gap-3">
            <button type="submit" disabled={!ready} aria-label={`Add ${product.name} to quote`} className="min-h-11 flex-1 rounded-lg bg-neutral-900 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:opacity-50">Add to quote</button>
            <Link href={detailUrl} aria-label={`Details for ${product.name}`} className="inline-flex min-h-11 items-center rounded px-1 text-sm font-medium text-neutral-700 underline-offset-4 hover:underline">Details</Link>
          </div>
          <p role="status" className="mt-3 min-h-5 text-xs leading-5 text-neutral-600">{feedback}</p>
        </form>
      </div>
    </article>
  );
}
