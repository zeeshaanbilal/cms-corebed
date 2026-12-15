import type { MetadataRoute } from "next";
import { catalog } from "@/lib/wordpress";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    "",
    "/shop",
    "/about",
    "/faq",
    "/craftsmanship",
    "/contact",
    "/shipping",
    "/returns",
    "/terms-of-service",
    "/privacy-policy",
    "/cookie-policy",
    ...((await catalog()) || []).map((product) => "/product/" + product.slug),
  ].map((path) => ({ url: "https://www.corebed.com" + path }));
}
