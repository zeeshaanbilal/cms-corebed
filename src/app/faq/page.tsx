import { customerSite } from "@/lib/customer-site";
import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Frequently asked questions",
  description: "Quick answers about shopping with CoreBed.",
  alternates: { canonical: "/faq" },
};
export default function Page() {
  return (
    <Guide
      title={"Frequently asked questions"}
      lead={"Quick answers about shopping with CoreBed."}
      topics={[
        [
          "How do I choose a size?",
          "Measure your mattress width, length and depth, including any topper. Compare those measurements with the listing or email us for help.",
        ],
        [
          "Where are my saved items?",
          "Select the heart on a product and open Saved items on the same browser. Clearing site data also clears this list.",
        ],
        [
          "Where do I pay?",
          customerSite()
            ? "Review your bag, then continue to checkout for delivery and payment. Review the final total before submitting your order."
            : "Online payments are not open yet. Please contact us if you have a question about an item.",
        ],
        [
          "How do I check an order?",
          "Check the confirmation sent to your checkout email address. For delivery updates, email us with your order number from the address you used at checkout.",
        ],
        [
          "Can I return bedding?",
          "Ask about eligibility for the particular item before removing packaging or using it. Our Returns page explains how to request a review.",
        ],
      ]}
    />
  );
}
