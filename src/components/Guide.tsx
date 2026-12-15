import Link from "next/link";
export function Guide({
  title,
  lead,
  topics,
}: {
  title: string;
  lead: string;
  topics: string[][];
}) {
  return (
    <div className="wrap reading">
      <article>
        <div className="eyebrow">CoreBed</div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {topics.map(([heading, body, id]) => (
          <section key={heading} id={id}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
        <a className="cta" href="mailto:contact@corebed.com">
          contact@corebed.com ↗
        </a>
      </article>
      <aside>
        <h3>Useful links</h3>
        {[
          ["Sleep guide", "craftsmanship"],
          ["Delivery", "shipping"],
          ["Returns", "returns"],
          ["Frequently asked questions", "faq"],
          ["Contact us", "contact"],
        ].map(([label, path]) => (
          <Link key={path} href={"/" + path}>
            {label} ↗
          </Link>
        ))}
      </aside>
    </div>
  );
}
