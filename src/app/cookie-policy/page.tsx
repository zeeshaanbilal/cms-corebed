import { Guide } from "@/components/Guide";
export const metadata = {
  title: "Cookies & site storage",
  description:
    "CoreBed uses browser storage to keep your shopping choices available between visits.",
  alternates: { canonical: "/cookie-policy" },
};
export default function Page() {
  return (
    <Guide
      title={"Cookies & site storage"}
      lead={
        "CoreBed uses browser storage to keep your shopping choices available between visits."
      }
      topics={[
        [
          "Shopping bag and favorites",
          "The storefront uses local storage for your shopping bag and saved items. These choices belong to the browser you used.",
        ],
        [
          "Account and checkout",
          "WooCommerce and payment providers may use cookies for checkout sessions, sign-in and fraud prevention. Blocking these cookies can interrupt checkout.",
        ],
        [
          "Your controls",
          "Use browser settings to review or clear data for www.corebed.com and cms.corebed.com. Clearing it can sign you out or remove saved products.",
        ],
      ]}
    />
  );
}
