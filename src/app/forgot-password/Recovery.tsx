"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import styles from "../account/account.module.css";

export default function Recovery({ reset = false }: { reset?: boolean }) {
  const [token, setToken] = useState<string | null>(null);
  const [visible, show] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!reset) return;
    const key = location.hash.slice(1);
    setToken((old) => old ?? (/^[A-Za-z0-9]{20}$/.test(key) ? key : ""));
    if (location.hash)
      history.replaceState(history.state, "", location.pathname);
  }, [reset]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const password = fields.get("password");
    if (reset && password !== fields.get("confirm")) {
      setError("The passwords don’t match.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const res = await fetch(reset ? "/api/auth/reset" : "/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          reset ? { token, password } : { email: fields.get("email") },
        ),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToken("");
        setDone(true);
      } else if (res.status === 410) setToken("");
      else setError(data.error || "Please try again.");
    } catch {
      setError("Connection interrupted. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className={styles.auth}>
      <div className="eyebrow">My CoreBed</div>
      {done ? (
        <div role="status">
          <h1>{reset ? "Password updated" : "Check your email"}</h1>
          <p>
            {reset
              ? "Sign in with your new password."
              : "If that email belongs to a CoreBed customer, we’ll send a link to reset the password. The link expires in 30 minutes. Check your spam folder if it doesn’t arrive."}
          </p>
          <Link href="/login" className="cta">
            Sign in <ArrowRight size={18} />
          </Link>
          {!reset && (
            <p>
              <button className="line" onClick={() => setDone(false)}>
                Try another email address
              </button>
            </p>
          )}
        </div>
      ) : reset && !token ? (
        token === null ? (
          <p>Opening your link…</p>
        ) : (
          <>
            <h1>Request a new link</h1>
            <p role="alert">
              This reset link is missing, expired or already used.
            </p>
            <Link href="/forgot-password" className="cta">
              Get a new link
            </Link>
          </>
        )
      ) : (
        <>
          <h1>{reset ? "Set a new password" : "Forgot your password?"}</h1>
          <p>
            {reset
              ? "Use at least 12 characters."
              : "Enter your account email and we’ll send you a link to reset your password."}
          </p>
          <form method="post" onSubmit={submit}>
            {reset ? (
              <>
                <label htmlFor="password">New password</label>
                <div className={styles.password}>
                  <input
                    type={visible ? "text" : "password"}
                    name="password"
                    id="password"
                    required
                    minLength={12}
                    maxLength={256}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    aria-label={visible ? "Hide password" : "Show password"}
                    onClick={() => show(!visible)}
                  >
                    {visible ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                <label htmlFor="confirm">Confirm new password</label>
                <input
                  type={visible ? "text" : "password"}
                  id="confirm"
                  name="confirm"
                  required
                  maxLength={256}
                  autoComplete="new-password"
                />
              </>
            ) : (
              <>
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="username"
                  maxLength={254}
                />
              </>
            )}
            {error && (
              <p className={styles.issue} role="alert">
                {error}
              </p>
            )}
            <button className="cta" disabled={pending} type="submit">
              {pending
                ? "Please wait…"
                : reset
                  ? "Update password"
                  : "Send reset link"}{" "}
              <ArrowRight size={18} />
            </button>
          </form>
          <p>
            <Link className="line" href="/login">
              Back to sign in
            </Link>
          </p>
          <p>
            Need help?{" "}
            <a className="line" href="mailto:contact@corebed.com">
              Email customer care
            </a>
          </p>
        </>
      )}
    </section>
  );
}
