"use client";
import type { Product } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Save } from "@/components/ProductCard";
export function ProductForm({ product }: { product: Product }) {
  const router = useRouter();
  const add = useCartStore((s) => s.addItem);
  return (
    <div className="purchase">
      {product.nativeOptions ? (
        <a
          className="cta"
          href={
            "https://cms.corebed.com/product/" +
            encodeURIComponent(product.slug) +
            "/"
          }
        >
          Choose options at CoreBed
        </a>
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
