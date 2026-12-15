import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Privacy policy",
  description:
    "This page describes how the CoreBed storefront and our WooCommerce checkout handle shopping information.",
  alternates: { canonical: "/privacy-policy" },
};
export default function Page() {
  return (
    <Guide
      title={"Privacy policy"}
      lead={
        "This page describes how the CoreBed storefront and our WooCommerce checkout handle shopping information."
      }
      topics={[
        [
          "Shopping and checkout",
          "Your browser stores your bag and saved items. When you continue to checkout, product IDs and quantities are sent to our WooCommerce checkout. Checkout collects the contact and address details you enter to process orders and delivery.",
        ],
        [
          "Service providers",
          "Our web hosts handle connection information to deliver pages. Payment providers process payment information at checkout. Delivery partners receive the details needed for shipping.",
        ],
        [
          "Your information",
          "You can remove saved items and clear local site data in your browser. To ask about account or order records, contact us from the email address you used when ordering.",
        ],
      ]}
    />
  );
}
