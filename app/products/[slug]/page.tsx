import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import type { Product } from "@/types/product";
import Breadcrumb from "@/components/Breadcrumb";
import ProductMainSection from "@/components/ProductMainSection";
import ProductAssistantEntry from "@/components/ProductAssistantEntry";
import { FEATURES } from "@/lib/features";
import ProductGrid from "@/components/ProductGrid";
import Reveal from "@/components/Reveal";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Pre-render every product page at build time (SSG). The catalogue is the
// single source of truth — this just enumerates its slugs.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  // The root layout's title template ("%s — NAYA") wraps this automatically.
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} — NAYA`,
      description: product.shortDescription,
      images: [{ url: product.image }],
      type: "website",
    },
  };
}

/**
 * Related products: same category first (featured ones prioritized), excluding
 * the current product. If the category is thin, top up with featured products
 * from elsewhere so the section is never a dead end — and never random.
 */
function getRelatedProducts(current: Product, limit = 3): Product[] {
  const sameCategory = products
    .filter((p) => p.category === current.category && p.id !== current.id)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fillers = products.filter(
    (p) =>
      p.id !== current.id &&
      p.category !== current.category &&
      p.featured &&
      p.inStock
  );

  return [...sameCategory, ...fillers].slice(0, limit);
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      {/* Main product section */}
      <div className="mt-8">
        <ProductMainSection product={product} />
      </div>

      {/* Why You'll Love It */}
      {product.benefits.length > 0 && (
        <Reveal className="mt-16 sm:mt-24">
          <section aria-labelledby="benefits-heading">
            <h2
              id="benefits-heading"
              className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
            >
              Why You&apos;ll Love It
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {product.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex gap-3 rounded-2xl border border-line bg-surface p-4"
                >
                  <Check
                    size={18}
                    strokeWidth={2.5}
                    aria-hidden
                    className="mt-0.5 shrink-0 text-sage"
                  />
                  <span className="text-sm leading-relaxed text-charcoal">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      )}

      {/* Product Details + Suitable For */}
      <Reveal className="mt-16 sm:mt-24">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="details-heading">
            <h2
              id="details-heading"
              className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
            >
              Product Details
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {product.description}
            </p>
          </section>

          {product.suitableFor.length > 0 && (
            <section aria-labelledby="suitable-heading">
              <h2
                id="suitable-heading"
                className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
              >
                Suitable For
              </h2>
              <p className="mt-4 text-sm font-medium text-muted">Designed for</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.suitableFor.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-charcoal"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Reveal>

      {/* How To Use + Key Ingredients */}
      <Reveal className="mt-16 sm:mt-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <section aria-labelledby="howto-heading">
            <h2
              id="howto-heading"
              className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
            >
              How To Use
            </h2>
            <div className="mt-4 rounded-2xl border border-line bg-sage-soft/40 p-6">
              <p className="leading-relaxed text-charcoal">{product.howToUse}</p>
            </div>
          </section>

          {product.ingredients.length > 0 && (
            <section aria-labelledby="ingredients-heading">
              <h2
                id="ingredients-heading"
                className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
              >
                Key Ingredients
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-charcoal"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Full ingredient list. If you have sensitive skin, patch-test
                before first use.
              </p>
            </section>
          )}
        </div>
      </Reveal>

      {/* You May Also Like */}
      {related.length > 0 && (
        <Reveal className="mt-16 sm:mt-24">
          <section aria-labelledby="related-heading">
            <h2
              id="related-heading"
              className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
            >
              You May Also Like
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </section>
        </Reveal>
      )}

      {/* AI Product Assistant entry point — behind a feature flag (off by default) */}
      {FEATURES.productAssistant && (
        <Reveal className="mt-16 sm:mt-24">
          <ProductAssistantEntry />
        </Reveal>
      )}
    </div>
  );
}
