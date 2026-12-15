import { catalog } from "@/lib/wordpress";
import { ShopClient } from "../shop/ShopClient";
export const dynamic = "force-dynamic";
export const metadata = { title: "Saved items", robots: { index: false } };
export default async function Saved() {
  return <ShopClient mode="Saved items" products={await catalog()} />;
}
