import { catalog } from "@/lib/wordpress";
import { ShopClient } from "../shop/ShopClient";
export const metadata = { title: "Search", robots: { index: false } };
export default async function Search({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const q = (await searchParams).q;
  return (
    <ShopClient
      mode="Search"
      initial={typeof q === "string" ? q : ""}
      products={await catalog()}
    />
  );
}
