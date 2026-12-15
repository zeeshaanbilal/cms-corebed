import { Bag } from "../cart/Bag";
import { customerSite } from "@/lib/customer-site";
import { catalog } from "@/lib/wordpress";
export async function CheckoutForm() {
  return <Bag products={await catalog()} checkout site={customerSite()} />;
}
