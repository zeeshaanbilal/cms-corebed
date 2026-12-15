import { catalog } from "@/lib/wordpress";
import { ShopClient } from "../ShopClient";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Shop bedding & pillows",
  alternates: { canonical: "/shop" },
};
export default async function Shop({
  params,
}: {
  params: Promise<{ category?: string[] }>;
}) {
  const category = (await params).category?.[0];
  return (
    <ShopClient
      key={category || "all"}
      products={await catalog()}
      categoryParam={category}
    />
  );
}
