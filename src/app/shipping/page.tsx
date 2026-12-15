import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Shipping & delivery",
  description:
    "Delivery options depend on your address and the items in your bag.",
  alternates: { canonical: "/shipping" },
};
export default function Page() {
  return (
    <Guide
      title={"Shipping & delivery"}
      lead={
        "Delivery options depend on your address and the items in your bag."
      }
      topics={[
        [
          "Before you pay",
          "Enter your shipping address at checkout to check available delivery methods and fees. If no option appears, contact us with the product and ZIP code before placing an order.",
        ],
        [
          "Delivery timing",
          "Need your order by a particular date? Ask us to check dispatch and transit estimates for the item before you buy.",
        ],
        [
          "Tracking and changes",
          "Use the tracking link in your shipping email if one is provided. For address corrections or a missing package, send your order number as soon as possible.",
        ],
      ]}
    />
  );
}
