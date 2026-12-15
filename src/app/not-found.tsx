import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap blockspace">
      <h1>We couldn’t find that page</h1>
      <p>The link may have changed or an item may no longer be available.</p>
      <Link className="cta" href="/shop">
        Back to the shop
      </Link>
    </section>
  );
}
