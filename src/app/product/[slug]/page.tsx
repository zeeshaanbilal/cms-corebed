import { customerSite } from "@/lib/customer-site";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cache } from "react";
import { catalog } from "@/lib/wordpress";
import { ProductGallery } from "./ProductGallery";
import { ProductForm } from "./ProductForm";
import { ProductCard } from "@/components/ProductCard";
export const dynamic = "force-dynamic";
const load = cache(catalog);
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  const item = (await load())?.find((x) => x.slug === slug);
  return item
    ? {
        title: item.name,
        description: item.description.slice(0, 155),
        openGraph: { images: item.images },
        alternates: { canonical: "/product/" + slug },
      }
    : { robots: { index: false } };
}
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const products = await load();
  if (!products)
    return (
      <div className="wrap blockspace">
        <h1>Product temporarily unavailable</h1>
        <a className="line" href="/shop">
          Try the shop again
        </a>
      </div>
    );
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = products
    .filter((x) => x.category === p.category && x.id !== p.id)
    .slice(0, 4);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: p.images,
    description: p.description,
    offers: {
      "@type": "Offer",
      url: "https://www.corebed.com/product/" + slug,
      priceCurrency: "USD",
      price: p.price,
      availability: "https://schema.org/InStock",
    },
  };
  return (
    <div className="wrap blockspace">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/shop" className="line">
        ← Shop all
      </Link>
      <div className="detail">
        <ProductGallery images={p.images} productName={p.name} />
        <section>
          <div className="eyebrow">{p.category}</div>
          <h1>{p.name}</h1>
          <h3>
            {p.nativeOptions ? "From " : ""}${p.price.toFixed(2)}{" "}
            {p.compareAtPrice && <s>${p.compareAtPrice.toFixed(2)}</s>}
          </h3>
          {p.reviewCount > 0 && (
            <p>
              ★ {p.rating} from {p.reviewCount} reviews
            </p>
          )}
          <p>{p.description}</p>
          {p.materials.length > 0 && (
            <p>Materials · {p.materials.join(", ")}</p>
          )}
          {p.features.map((f) => (
            <p key={f}>{f}</p>
          ))}
          <ProductForm site={customerSite()} product={p} />
          <p>
            <Link className="line" href="/shipping">
              Delivery
            </Link>{" "}
            ·{" "}
            <Link className="line" href="/returns">
              Returns
            </Link>{" "}
            ·{" "}
            <Link className="line" href="/contact">
              Ask a question
            </Link>
          </p>
        </section>
      </div>
      {!!related.length && (
        <>
          <h2>More to explore</h2>
          <div className="tiles">
            {related.map((x) => (
              <ProductCard product={x} key={x.id} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
