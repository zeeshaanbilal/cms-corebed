import { CheckoutForm } from "./CheckoutForm";
export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout", robots: { index: false } };
export default function Page() {
  return <CheckoutForm />;
}
