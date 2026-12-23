import "./home.css";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  PackageOpen,
  MessageCircle,
  Layers,
  Plus,
} from "lucide-react";
import { Rooms } from "@/components/Rooms";
import { ProductCard } from "@/components/ProductCard";
import { catalog } from "@/lib/wordpress";

export const metadata = { alternates: { canonical: "/" } };
export const dynamic = "force-dynamic";

const chapters = [
  {
    id: "pillow",
    title: "Choose a pillow",
    image: "1522771739844-6a9f6d5f14af",
    copy: "See how your sleep position and mattress affect the pillow height that feels right.",
  },
  {
    id: "fabric",
    title: "Compare sheet fabrics",
    image: "1582582621959-48d27397dc69",
    copy: "Decide between crisp percale, smooth sateen and the relaxed texture of linen.",
  },
  {
    id: "layers",
    title: "Layer your bed",
    image: "1505693416388-ac5ce068fe85",
    copy: "Start with a fitted sheet and build up warmth with covers you can easily fold back.",
  },
];

const questions = [
  [
    "How do I measure my bed for a fitted sheet?",
    "Measure the width and length of the mattress, then measure from its base to the top of any topper you use. Compare all three measurements with the sheet dimensions and pocket depth.",
  ],
  [
    "How can I tell if my pillow is too high?",
    "Try lying in your usual sleep position. If your chin tips toward your chest or your head tilts away from the mattress, try a thinner pillow. Compare pillows under the weight of your head, since different fills compress differently.",
  ],
  [
    "Which sheets have a crisp hotel feel?",
    "Look for percale. Its plain weave gives it a matte finish and a crisp feel. If you prefer sheets that drape closer to your body, try sateen.",
  ],
];

export default async function Home() {
  const products = await catalog();
  const ready = !!products?.length;
  return (
    <div className="cb-home">
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">Bedding &amp; pillows</div>
          <h1>
            Soft layers.
            <br />
            <em>Slow mornings.</em>
          </h1>
          <p>
            Build a bed you love to come home to, from the feel of your sheets
            to the height of your pillow.
          </p>
          <div className="home-links">
            <Link className="cta" href={ready ? "/shop" : "/craftsmanship"}>
              {ready ? "Shop the collection" : "Explore the sleep guide"}{" "}
              <ArrowRight size={18} />
            </Link>
            <a className="line" href="#sleep-guide">
              {ready ? "Sleep guide" : "Browse topics"}
            </a>
          </div>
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
      <nav className="strip" aria-label="Shopping help">
        <div className="wrap benefits">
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
      </nav>
      {ready && (
        <section className="wrap blockspace collection">
          <div className="sectionhead">
            <h2>In the collection</h2>
            <Link href="/shop" className="line">
              Shop all →
            </Link>
          </div>
          <div className="tiles">
            {products?.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      <section className="wrap blockspace" id="sleep-guide">
        <div className="eyebrow">The sleep guide</div>
        <h2>
          Find your kind of <em>comfort</em>
        </h2>
        <div className="guides">
          {chapters.map(({ id, title, image, copy }, index) => (
            <Link href={"/craftsmanship#" + id} key={id}>
              <div>
                <Image
                  src={"/rooms/" + image + ".webp"}
                  fill
                  sizes="(max-width:760px) 92vw, 30vw"
                  alt=""
                />
                <span className="chapter" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3>
                {title}
                <ArrowUpRight />
              </h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-help">
        <div className="wrap blockspace">
          <div>
            <div className="eyebrow">Ask CoreBed</div>
            <h2>Bedding questions</h2>
            <Link href="/contact" className="line">
              Get in touch <ArrowUpRight size={17} />
            </Link>
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
