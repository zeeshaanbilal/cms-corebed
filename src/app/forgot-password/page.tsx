import Link from "next/link";
import styles from "../account/account.module.css";
export const metadata = { title: "Password help", robots: { index: false } };
export default function Help() {
  return (
    <section className={styles.auth}>
      <h1>Password help</h1>
      <p>
        For help recovering your account, contact CoreBed from your registered
        email address. Never send your password or a verification code.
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
