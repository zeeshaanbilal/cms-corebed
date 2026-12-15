"use client";
import Link from "next/link";
import type { Product } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Save } from "@/components/ProductCard";
export function ProductForm({
  product,
  site,
}: {
  product: Product;
  site: string | null;
}) {
  const router = useRouter();
  const add = useCartStore((s) => s.addItem);
  return (
    <div className="purchase">
      {product.nativeOptions ? (
        site ? (
          <a
            className="cta"
            href={site + "/product/" + encodeURIComponent(product.slug) + "/"}
          >
            Choose options at CoreBed
          </a>
        ) : (
          <Link className="cta" href="/contact">
            Ask about options
          </Link>
        )
      ) : (
        <button
          className="cta"
          onClick={() => {
            add({ productId: product.id, product, quantity: 1 });
            router.push("/cart");
          }}
        >
          Add to bag · ${product.price.toFixed(2)}
        </button>
      )}
      <Save product={product} />
    </div>
  );
}
