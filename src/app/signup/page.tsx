import { AuthForm } from "../account/AuthForm";
import { redirect } from "next/navigation";
import { signedIn } from "@/lib/customer-auth";
export const metadata = { title: "Create account", robots: { index: false } };
export default async function Signup() {
  if (await signedIn()) redirect("/account");
  return <AuthForm signup />;
}
