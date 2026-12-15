"use client";
import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { useShopStore } from "@/lib/store";

export function ShopClient({
  products,
  categoryParam,
  mode = "Shop",
  initial = "",
}: {
  products: Product[] | null;
  categoryParam?: string;
  mode?: string;
  initial?: string;
}) {
  const saved = useShopStore((s) => s.wishlist);
  const [q, setQ] = useState(initial);
  const [category, setCategory] = useState(categoryParam?.toLowerCase() || "");
  const [order, setOrder] = useState("");
  const source = (products || []).filter(
    (p) => mode !== "Saved items" || saved.includes(p.id),
  );
  const categories = Array.from(new Set(source.map((p) => p.category)));
  const list = source.filter(
    (p) =>
      (!category || p.category.toLowerCase() === category) &&
      [p.name, p.category, p.description, ...p.materials]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  if (order)
    list.sort((a, b) =>
      order === "asc" ? a.price - b.price : b.price - a.price,
    );
  return (
    <section className="wrap blockspace">
      <div className="eyebrow">CoreBed</div>
      <h1>{mode}</h1>
      {products === null ? (
        <div className="notice">
          The collection couldn’t load. <a href="/shop">Try again</a> or{" "}
          <Link href="/contact">contact us</Link>.
        </div>
      ) : !source.length ? (
        <div className="notice">
          {mode === "Saved items" ? (
            <>
              <p>Tap the heart on a product to save it here on this device.</p>
              <Link className="cta" href="/shop">
                Visit the shop
              </Link>
            </>
          ) : (
            <>
              <h2>Our collection is coming soon</h2>
              <p>
                While we prepare our first collection, learn how to choose
                fabrics, layer bedding and find a pillow that suits you.
              </p>
              <Link className="cta" href="/craftsmanship">
                Read the sleep guide
              </Link>{" "}
              <Link href="/contact" className="line">
                Ask a question
              </Link>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="filters">
            <input
              type="search"
              placeholder="Search bedding"
              aria-label="Search bedding"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c.toLowerCase()}>
                  {c}
                </option>
              ))}
            </select>
            <select
              aria-label="Sort"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            >
              <option value="">Newest</option>
              <option value="asc">Price ↑</option>
              <option value="desc">Price ↓</option>
            </select>
          </div>
          <p aria-live="polite">
            {list.length} {list.length === 1 ? "item" : "items"}
          </p>
          {!list.length && (
            <button
              className="line"
              onClick={() => {
                setQ("");
                setCategory("");
              }}
            >
              Clear filters
            </button>
          )}
          <div className="tiles">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
