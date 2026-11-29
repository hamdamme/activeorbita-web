import { pageMetadata } from "@/lib/seo";
import ProductCatalog from "./product-catalog";
import { products } from "@/app/data/products";

export const metadata = pageMetadata('Wholesale Product Catalog', 'Explore motor oils, transmission fluids, auto parts and personal-care products. Browse by category and request a quote for your business.', '/products');

export default function ProductsPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Wholesale Product Catalog
          </h1>

          <p className="mt-3 max-w-2xl text-base text-neutral-600">
            Find the supplies your business needs. Choose a category, add products to your list, and request one wholesale quote.
          </p>
        </div>

        <section aria-labelledby="catalog-heading">
          <h2 id="catalog-heading" className="sr-only">Find a product</h2>
          <ProductCatalog products={products} />
        </section>
      </div>
    </main>
  );
}