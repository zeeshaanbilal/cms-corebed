import Recovery from "./Recovery";
import { recoveryReady } from "@/lib/customer-auth";
import styles from "../account/account.module.css";
import Link from "next/link";
export const metadata = { title: "Forgot password", robots: { index: false } };
export const dynamic = "force-dynamic";
export default async function ForgotPassword() {
  if (await recoveryReady()) return <Recovery />;
  return (
    <section className={styles.auth}>
      <h1>Forgot your password?</h1>
      <p>
        Automatic password resets are temporarily unavailable. For help, email
        us from your account address. Never send your password or a reset link.
      </p>
      <a
        className="cta"
        href="mailto:contact@corebed.com?subject=Account%20access"
      >
        Email customer care
      </a>
      <p>
        <Link className="line" href="/login">
          Back to sign in
        </Link>
      </p>
    </section>
  );
}
