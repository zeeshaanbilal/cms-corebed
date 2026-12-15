import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Returns & refunds",
  description:
    "Contact us before sending anything back. We’ll need your order number, the item name and the reason for your request.",
  alternates: { canonical: "/returns" },
};
export default function Page() {
  return (
    <Guide
      title={"Returns & refunds"}
      lead={
        "Contact us before sending anything back. We’ll need your order number, the item name and the reason for your request."
      }
      topics={[
        [
          "Check eligibility",
          "Before buying, ask us to confirm any return window, packaging requirements and return shipping costs for your item. Keep the original packaging while your request is reviewed.",
        ],
        [
          "Damage or incorrect items",
          "Send photos of the item and packaging with your order number. Keep the shipping label until we respond.",
        ],
        [
          "Next steps",
          "Wait for the return address and instructions before shipping. Ask us about the refund amount, method and timing for an approved request.",
        ],
      ]}
    />
  );
}
