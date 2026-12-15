import { AuthForm } from "../account/AuthForm";
import { redirect } from "next/navigation";
import { signedIn } from "@/lib/customer-auth";
export const metadata = { title: "Sign in", robots: { index: false } };
export default async function Login() {
  if (await signedIn()) redirect("/account");
  return <AuthForm />;
}
