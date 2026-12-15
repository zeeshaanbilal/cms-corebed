import { signedIn } from "@/lib/customer-auth";
import { AuthForm, SignOut } from "./AuthForm";
import Link from "next/link";
import { ArrowUpRight, Heart, ShoppingBag, PackageOpen } from "lucide-react";
import styles from "./account.module.css";

export const metadata = { title: "My account", robots: { index: false } };
const destinations = [
  {
    href: "/wishlist",
    title: "Saved items",
    Icon: Heart,
    detail: "Revisit your favorites on this device.",
  },
  {
    href: "/cart",
    title: "Shopping bag",
    Icon: ShoppingBag,
    detail: "Review your items and quantities.",
  },
  {
    href: "/order-confirmation",
    title: "Order help",
    Icon: PackageOpen,
    detail: "Find a confirmation or ask about a delivery.",
  },
];

export default async function Account() {
  const active = await signedIn();
  if (active === false) return <AuthForm />;
  if (active === null)
    return (
      <section className="wrap blockspace">
        <h1>Account unavailable</h1>
        <p>We couldn’t verify your session. Please refresh or sign out.</p>
        <SignOut />
      </section>
    );
  return (
    <section className="wrap blockspace">
      <div className="eyebrow">CoreBed</div>
      <h1>My account</h1>
      <SignOut />
      <div className={styles.cards}>
        {destinations.map(({ href, title, Icon, detail }) => (
          <Link key={href} href={href}>
            <span>
              <Icon aria-hidden size={26} strokeWidth={1.45} />
              <ArrowUpRight aria-hidden size={20} />
            </span>
            <h2>{title}</h2>
            <p>{detail}</p>
          </Link>
        ))}
      </div>
      <Link className="line" href="/contact">
        Contact customer care →
      </Link>
    </section>
  );
}
