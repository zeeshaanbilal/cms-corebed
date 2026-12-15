"use client";
import { useCartStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
export function Bag({
  products,
  checkout = false,
  site,
}: {
  products: Product[] | null;
  checkout?: boolean;
  site?: string | null;
}) {
  const { items, updateQuantity, removeItem } = useCartStore();
  const rows = items.map((i) => ({
    ...i,
    live: products?.find(
      (p) =>
        p.id === i.productId && p.slug === i.product.slug && !p.nativeOptions,
    ),
  }));
  const valid =
    products &&
    rows.length > 0 &&
    rows.every(
      (r) =>
        r.live &&
        /^[1-9]\d*$/.test(r.productId) &&
        Number.isSafeInteger(r.quantity) &&
        r.quantity > 0 &&
        (!r.size || r.size === "Standard") &&
        !r.firmness,
    );
  const subtotal = rows.reduce(
    (sum, r) => sum + (r.live?.price || 0) * r.quantity,
    0,
  );
  const url =
    site +
    "/checkout-link/?products=" +
    rows.map((i) => i.productId + ":" + i.quantity).join(",");
  return (
    <section className="wrap blockspace">
      <h1>{checkout ? "Review your order" : "Shopping bag"}</h1>
      {!rows.length ? (
        <div className="notice">
          <p>Your bag is empty.</p>
          <Link className="cta" href="/shop">
            Explore the shop
          </Link>
        </div>
      ) : (
        <div className="bag">
          <div>
            {rows.map((r) => (
              <div key={r.id} className="bagrow">
                {r.live && (
                  <Image
                    src={r.live.images[0]}
                    width={90}
                    height={100}
                    alt=""
                  />
                )}
                <div>
                  <h3>
                    {r.live ? (
                      <Link href={"/product/" + r.live.slug}>
                        {r.live.name}
                      </Link>
                    ) : (
                      r.product.name
                    )}
                  </h3>
                  {r.live ? (
                    <p>${r.live.price.toFixed(2)} each</p>
                  ) : (
                    <p>
                      {products
                        ? "Unavailable. Remove this item to continue."
                        : "Couldn’t verify availability."}
                    </p>
                  )}
                  <div className="qty">
                    <button
                      aria-label="Decrease quantity"
                      disabled={r.quantity <= 1}
                      onClick={() => updateQuantity(r.id, r.quantity - 1)}
                    >
                      −
                    </button>
                    {r.quantity}
                    <button
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(r.id, r.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      aria-label={"Remove " + r.product.name}
                      onClick={() => removeItem(r.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="notice">
            <h3 aria-live="polite">Subtotal · ${subtotal.toFixed(2)}</h3>
            <p>
              Check delivery options, taxes and your final total at CoreBed
              checkout.
            </p>
            {!products ? (
              <a className="line" href="/cart">
                Refresh availability
              </a>
            ) : !valid ? (
              <p>Remove unavailable items or reselect options in the shop.</p>
            ) : checkout ? (
              site ? (
                <a className="cta" href={url}>
                  Continue to payment →
                </a>
              ) : (
                <p role="status">
                  Online payment is not available yet.{" "}
                  <Link href="/contact">Contact us</Link> with any questions.
                </p>
              )
            ) : (
              <Link className="cta" href="/checkout">
                Review order →
              </Link>
            )}
            <p>
              <Link className="line" href={checkout ? "/cart" : "/shop"}>
                {checkout ? "Back to bag" : "Continue shopping"}
              </Link>
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
