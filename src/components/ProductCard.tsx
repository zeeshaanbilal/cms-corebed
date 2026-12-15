"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/data";
import { useShopStore } from "@/lib/store";
export function Save({ product }: { product: Product }) {
  const saved = useShopStore((s) => s.wishlist.includes(product.id));
  const toggle = useShopStore((s) => s.toggleWishlist);
  return (
    <button
      className="save"
      aria-pressed={saved}
      aria-label={(saved ? "Unsave " : "Save ") + product.name}
      onClick={() => toggle(product.id)}
    >
      <Heart fill={saved ? "currentColor" : "none"} size={20} />
    </button>
  );
}
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="tile">
      <Link href={"/product/" + p.slug}>
        <div className="art">
          <Image
            fill
            src={p.images[0]}
            sizes="(max-width:760px) 46vw, 24vw"
            alt={p.name}
          />
        </div>
        <small>{p.category}</small>
        <h3>{p.name}</h3>
        <span>
          {p.nativeOptions ? "From " : ""}${p.price.toFixed(2)}{" "}
          {p.compareAtPrice && <s>${p.compareAtPrice.toFixed(2)}</s>}
        </span>
        {p.reviewCount > 0 && (
          <p>
            ★ {p.rating} ({p.reviewCount})
          </p>
        )}
      </Link>
      <Save product={p} />
    </article>
  );
}
