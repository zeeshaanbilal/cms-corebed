import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Shopping terms",
  description:
    "Review the product details, delivery options and final amount before placing an order.",
  alternates: { canonical: "/terms-of-service" },
};
export default function Page() {
  return (
    <Guide
      title={"Shopping terms"}
      lead={
        "Review the product details, delivery options and final amount before placing an order."
      }
      topics={[
        [
          "Prices and availability",
          "The storefront displays prices in US dollars. Availability may change while items are in your bag. Check quantities, delivery charges and taxes at checkout.",
        ],
        [
          "Your order",
          "Use an accurate delivery address and an email you can access. Save the order confirmation and contact us promptly if any information needs correcting.",
        ],
        [
          "Product care and returns",
          "Follow care instructions supplied with your item. Review shipping and returns information before ordering and ask us to confirm any product-specific trial or warranty.",
        ],
      ]}
    />
  );
}
