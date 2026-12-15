import "server-only";
import { storefrontImage } from "./media";
export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  };
}

export async function fetchLatestPosts(count: number = 3): Promise<Post[]> {
  const query = `
    query GetLatestPosts($first: Int!) {
      posts(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          id
          title
          slug
          excerpt
          date
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  `;

  // We are wrapping this in a try-catch because if the URL is dummy or fails,
  // we don't want the build/page to crash completely.
  try {
    const res = await fetch(
      process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT ||
        "https://cms.corebed.com/graphql",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          variables: { first: count },
        }),
        // Revalidate every hour (3600 seconds) - adjust as needed
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) {
      console.error("Failed to fetch posts from WordPress:", res.statusText);
      return [];
    }

    const { data } = await res.json();
    const posts: Post[] = data?.posts?.nodes || [];
    return posts.map((post) => {
      const image = post.featuredImage?.node;
      if (image) image.sourceUrl = storefrontImage(image.sourceUrl);
      return post;
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

// Catalog reads are public. Order credentials belong only in server-side checkout.
import type { Product, Category } from "./data";

interface StoreProduct {
  type: string;
  id: number;
  slug: string;
  name: string;
  description: string;
  short_description: string;
  prices: {
    price: string;
    regular_price: string;
    currency_minor_unit: number;
    currency_code: string;
  };
  categories: { name: string }[];
  images: { src: string }[];
  attributes: { name: string; terms: { name: string }[] }[];
  average_rating: string;
  review_count: number;
  is_in_stock: boolean;
  is_purchasable: boolean;
}

function categoryFor(item: StoreProduct): Category {
  const categories: Category[] = [
    "Mattresses",
    "Pillows",
    "Bedding",
    "Bundles",
  ];
  const match = categories.find((category) =>
    item.categories.some(
      (c) => c.name.toLowerCase() === category.toLowerCase(),
    ),
  );
  if (match) return match;
  if (/pillow/i.test(item.name)) return "Pillows";
  if (/sheet|bedding/i.test(item.name)) return "Bedding";
  if (/bundle/i.test(item.name)) return "Bundles";
  return /mattress/i.test(item.name) ? "Mattresses" : "Accessories";
}

function toProduct(item: StoreProduct): Product | null {
  const { prices } = item;
  // The storefront renders USD. Never label another currency as dollars.
  if (
    prices.currency_code !== "USD" ||
    !Number.isInteger(prices.currency_minor_unit)
  ) {
    return null;
  }
  const divisor = 10 ** prices.currency_minor_unit;
  const price = Number(prices.price) / divisor;
  const regular = Number(prices.regular_price) / divisor;
  if (!prices.price || !Number.isFinite(price)) return null;

  const attribute = (...names: string[]) =>
    item.attributes
      .find((a) => names.includes(a.name.toLowerCase()))
      ?.terms.map((t) => t.name) ?? [];
  const sizes = attribute("size");
  const firmness = attribute("firmness");
  const images = item.images
    .map((image) => storefrontImage(image.src))
    .filter((src) => src && !src.includes("woocommerce-placeholder"));
  // Publish complete listings only. Never substitute a lifestyle photo for a product.
  const description = (item.short_description || item.description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .trim();
  if (!images.length || !description) return null;
  return {
    id: String(item.id),
    slug: item.slug,
    name: item.name,
    category: categoryFor(item),
    price,
    compareAtPrice: regular > price ? regular : undefined,
    description,
    nativeOptions: item.type !== "simple",
    rating: Number(item.average_rating) || 0,
    reviewCount: item.review_count || 0,
    images,
    materials: attribute("material", "materials"),
    features: attribute("feature", "features", "key features"),
    sizes: (sizes.length ? sizes : ["Standard"]) as Product["sizes"],
    firmness: firmness.length ? (firmness as Product["firmness"]) : undefined,
  };
}

export async function getProducts(): Promise<Product[]> {
  const base =
    process.env.NEXT_PUBLIC_WORDPRESS_URL?.trim() || "https://cms.corebed.com";
  const url = new URL("/wp-json/wc/store/v1/products", base);
  const products: Product[] = [];
  const seen = new Set<number>();
  for (let page = 1; ; page++) {
    url.search = "?per_page=100&page=" + page + "&catalog_visibility=catalog";
    const response = await fetch(url.toString(), {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok)
      throw new Error("WooCommerce catalog HTTP " + response.status);
    const items: StoreProduct[] = await response.json();
    if (!Array.isArray(items))
      throw new Error("Unexpected WooCommerce catalog response");
    const before = seen.size;
    for (const item of items) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      if (item.is_in_stock && item.is_purchasable) {
        const product = toProduct(item);
        if (product) products.push(product);
      }
    }
    const pages = Number(response.headers.get("X-WP-TotalPages"));
    if (pages ? page >= pages : items.length < 100) return products;
    if (seen.size === before) throw new Error("WooCommerce pagination stalled");
  }
}

export async function catalog() {
  try {
    return await getProducts();
  } catch (error) {
    console.error(
      "Catalog unavailable",
      error instanceof Error ? error.message : "Unknown error",
    );
    return null;
  }
}
