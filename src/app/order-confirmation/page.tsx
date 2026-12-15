import Link from "next/link";
export const metadata = { title: "Order status", robots: { index: false } };
export default function Orders() {
  return (
    <section className="wrap blockspace">
      <h1>Check your order</h1>
      <p>
        Look for your confirmation email or sign in to see your orders. If
        you’re unsure whether an order went through, contact us before trying
        again.
      </p>
      <Link className="cta" href="/account">
        View account
      </Link>{" "}
      <Link className="line" href="/contact">
        Contact us
      </Link>
    </section>
  );
}
