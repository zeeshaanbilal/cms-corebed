import "./home.css";
import { HomeReveal } from "@/components/HomeReveal";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  PackageOpen,
  MessageCircle,
  Layers,
} from "lucide-react";
import { Rooms } from "@/components/Rooms";
import { ProductCard } from "@/components/ProductCard";
import { catalog } from "@/lib/wordpress";
export const metadata = { alternates: { canonical: "/" } };
export const dynamic = "force-dynamic";
export default async function Home() {
  const products = await catalog();
  const ready = !!products?.length;
  return (
    <HomeReveal>
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">The CoreBed collection</div>
          <h1>
            Soft layers.
            <br />
            <em>Slow mornings.</em>
          </h1>
          <p>
            Build a bed you love to come home to, from the feel of your sheets
            to the height of your pillow.
          </p>
          <Link className="cta" href={ready ? "/shop" : "/craftsmanship"}>
            {ready ? "Shop the collection" : "Explore the sleep guide"}{" "}
            <ArrowRight size={19} />
          </Link>
          {!ready && (
            <span className="caption">
              {products
                ? "Our collection is coming soon."
                : "Our shop is temporarily unavailable."}
            </span>
          )}
        </div>
        <Rooms />
      </section>
      <div className="strip">
        <div className="wrap benefits" data-reveal>
          <Link href="/craftsmanship">
            <Layers />
            Choosing your bedding
          </Link>
          <Link href="/shipping">
            <PackageOpen />
            Delivery information
          </Link>
          <Link href="/contact">
            <MessageCircle />
            Ask CoreBed
          </Link>
        </div>
      </div>
      {ready && (
        <section className="wrap blockspace">
          <div className="sectionhead" data-reveal>
            <h2>In the collection</h2>
            <Link href="/shop">Shop all →</Link>
          </div>
          <div className="tiles">
            {products?.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      <section className="wrap blockspace">
        <div data-reveal>
          <div className="eyebrow">The sleep guide</div>
          <h2>
            Find your kind of <em>comfort</em>
          </h2>
        </div>
        <div className="guides">
          {[
            ["pillow", "Choose a pillow", "1522771739844-6a9f6d5f14af"],
            ["fabric", "Compare sheet fabrics", "1582582621959-48d27397dc69"],
            ["layers", "Layer your bed", "1505693416388-ac5ce068fe85"],
          ].map(([id, title, img], index) => (
            <Link href={"/craftsmanship#" + id} key={id} data-reveal>
              <div>
                <Image
                  src={"/rooms/" + img + ".webp"}
                  fill
                  sizes="(max-width:760px) 92vw, 30vw"
                  alt=""
                />
              </div>
              <span className="chapter" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>
                {title}
                <ArrowUpRight />
              </h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="help">
        <div data-reveal>
          <svg
            className="dawn"
            aria-hidden="true"
            viewBox="0 0 96 48"
            stroke="currentColor"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
          >
            <path d="M6 34h84M20 40h56M39 46h18M31 34a17 17 0 0 1 34 0M48 3v8m-16-4 4 7m-16 4 7 4M64 7l-4 7m16 4-7 4" />
          </svg>
          <h2>Need a little guidance?</h2>
          <p>
            Tell us what you like about your current bedding and what you’d
            change.
          </p>
          <Link className="cta" href="/contact">
            Get in touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </HomeReveal>
  );
}
