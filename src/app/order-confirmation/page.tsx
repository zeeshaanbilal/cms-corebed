import Link from "next/link";
export const metadata = { title: "Order status", robots: { index: false } };
export default function Orders() {
  return (
    <section className="wrap blockspace">
      <h1>Check your order</h1>
      <p>
        Check your inbox and spam folder for your order confirmation. If you’re
        unsure whether an order went through, contact us before trying again.
      </p>
      <Link className="cta" href="/shipping">
        Delivery information
      </Link>{" "}
      <Link className="line" href="/contact">
        Contact us
      </Link>
    </section>
  );
}
