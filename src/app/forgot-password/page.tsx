import { customerSite } from "@/lib/customer-site";
import { redirect } from "next/navigation";
export default function Page() {
  const site = customerSite();
  redirect(site ? site + "/my-account/lost-password/" : "/account");
}
