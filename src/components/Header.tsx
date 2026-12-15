"use client";
import Link from "next/link";
import {
  Menu,
  X,
  Search,
  UserRound,
  ShoppingBag,
  Heart,
  MoonStar,
} from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useState } from "react";
import { usePathname } from "next/navigation";
const links = [
  ["Shop", "/shop"],
  ["Sleep guide", "/craftsmanship"],
  ["Our story", "/about"],
  ["Help", "/faq"],
];
export function Header() {
  const path = usePathname();
  const [opened, set] = useState("");
  const count = useCartStore((s) =>
    s.items.reduce((total, i) => total + i.quantity, 0),
  );
  const open = opened === path;
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") set("");
      }}
    >
      <div className="bar wrap">
        <button
          className="mob"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => set(open ? "" : path)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <Link className="brand" href="/" onClick={() => set("")}>
          <MoonStar strokeWidth={1.45} size={28} />
          CoreBed
        </Link>
        <nav
          aria-label="Main"
          className={open ? "nav expanded" : "nav"}
          onClick={() => set("")}
        >
          {links.map(([label, url]) => (
            <Link
              aria-current={path === url ? "page" : undefined}
              key={url}
              href={url}
            >
              {label}
            </Link>
          ))}
          <Link className="mob" href="/account">
            My account
          </Link>
          <Link className="mob" href="/wishlist">
            Saved items
          </Link>
        </nav>
        <div className="actions" onClick={() => set("")}>
          <Link aria-label="Search" href="/search">
            <Search />
          </Link>
          <Link className="wide" aria-label="Saved items" href="/wishlist">
            <Heart />
          </Link>
          <Link className="wide" href="/account" aria-label="My account">
            <UserRound />
          </Link>
          <Link href="/cart" aria-label={"Shopping bag, " + count + " items"}>
            <ShoppingBag />
            {count > 0 && <b>{count}</b>}
          </Link>
        </div>
      </div>
    </header>
  );
}
