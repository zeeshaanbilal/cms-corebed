"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";

export function CheckoutForm() {
  const items = useCartStore(state => state.items);
  const canTransfer = items.length > 0 && items.every(item =>
    /^[1-9]\d*$/.test(item.productId) && Number.isSafeInteger(item.quantity) &&
    item.quantity > 0 && (!item.size || item.size === "Standard") && !item.firmness
  );
  const products = items.map(item => item.productId + ":" + item.quantity).join(",");
  const checkout = "https://cms.corebed.com/checkout-link/?products=" + products;
  return (
    <section className="space-y-6">
      <h2 className="font-heading text-2xl">Complete your order</h2>
      {canTransfer ? (
        <>
          <p>Continue to CoreBed’s WooCommerce checkout to review your items, shipping, taxes and payment options. You haven’t been charged yet.</p>
          <a className="inline-block bg-black px-6 py-4 text-white" href={checkout}>
            Continue to WooCommerce checkout
          </a>
        </>
      ) : (
        <p>{items.length ? "This selection requires a specific product variation. Please review your cart before checkout." : "Your cart is empty."}</p>
      )}
      <Link className="block underline" href="/cart">Return to cart</Link>
    </section>
  );
}
