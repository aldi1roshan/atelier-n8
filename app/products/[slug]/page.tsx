import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductRow, RecentlyViewed } from "@/components/product/product-rows";
import { PurchaseForm } from "@/components/product/purchase-form";
import { RecordView } from "@/components/product/record-view";
import { Accordion } from "@/components/ui/accordion";
import { getCategory, getCollection } from "@/data/catalog";
import { PRODUCTS, getProductBySlug, relatedProducts } from "@/data/products";
import { formatIDR, keepHyphens } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.short,
    openGraph: { images: [product.images[0].src] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const collection = getCollection(product.collection)!;

  return (
    <>
      <RecordView productId={product.id} />
      <div className="grid pb-24 pt-16 lg:grid-cols-[1.45fr_1fr] lg:pb-32 lg:pt-18">
        <ProductGallery images={product.images} name={product.name} />

        <div className="gutter pt-8 lg:pl-14 lg:pt-12 xl:pl-20">
          <div className="lg:sticky lg:top-28">
            <nav aria-label="Breadcrumb" className="text-sm text-umber">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href="/shop" className="link-hover">
                    Shop
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`/shop?category=${category.slug}`} className="link-hover">
                    {category.name}
                  </Link>
                </li>
              </ol>
            </nav>

            <h1 className="display mt-6 text-[clamp(2.5rem,3.8vw,4rem)]">{keepHyphens(product.name)}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <p className="text-lg tabular-nums">{formatIDR(product.price)}</p>
              {product.badges.map((badge) => (
                <span key={badge} className="bg-sand px-3 py-1 text-xs font-medium">
                  {badge}
                </span>
              ))}
            </div>
            <p className="mb-9 mt-6 max-w-[52ch] text-base leading-relaxed text-umber">
              {product.description}
            </p>

            <PurchaseForm product={product} />

            <div className="mt-10">
              <Accordion
                defaultOpen="Details"
                items={[
                  {
                    title: "Details",
                    content: (
                      <ul className="space-y-1.5">
                        {product.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    title: "Specifications",
                    content: (
                      <dl className="space-y-2">
                        {[...product.specs, ["Reference", product.id] as const].map(
                          ([label, value]) => (
                            <div key={label} className="grid grid-cols-[9rem_1fr] gap-4">
                              <dt>{label}</dt>
                              <dd className="text-ink">{value}</dd>
                            </div>
                          ),
                        )}
                      </dl>
                    ),
                  },
                  {
                    title: "Shipping and returns",
                    content: (
                      <>
                        <p>
                          Delivery across Indonesia in 2 to 7 days, or the same day within
                          Jabodetabek. Fees start at {formatIDR(25_000)}. Returns are accepted
                          within 14 days.
                        </p>
                        <p className="mt-3">
                          These are demo estimates. No parcel will be sent.{" "}
                          <Link href="/shipping-returns" className="link-line text-ink">
                            Read the full policy
                          </Link>
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </div>
            <p className="mt-8 text-umber">
              Part of{" "}
              <Link href={`/collections/${collection.slug}`} className="link-line text-ink">
                {collection.name}
              </Link>
            </p>
          </div>
        </div>
      </div>

      <ProductRow title="Wear it with" products={relatedProducts(product)} />
      <RecentlyViewed excludeId={product.id} />
    </>
  );
}
