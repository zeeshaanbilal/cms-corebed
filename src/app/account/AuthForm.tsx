"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import styles from "./account.module.css";

export function AuthForm({ signup = false }: { signup?: boolean }) {
  const [visible, toggle] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const email = fields.get("email");
    const password = fields.get("password");
    if (signup && password !== fields.get("confirm")) {
      setError("The passwords don’t match.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/auth/" + (signup ? "register" : "login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        window.location.replace("/account");
        return;
      }
      setError(data.error || "Please try again.");
    } catch {
      setError("Connection interrupted. Please try again.");
    }
    setPending(false);
  }
  return (
    <section className={styles.auth}>
      <div className="eyebrow">My CoreBed</div>
      <h1>{signup ? "Create an account" : "Welcome back"}</h1>
      <p>
        {signup ? "Already have an account? " : "New to CoreBed? "}
        <Link className="line" href={signup ? "/login" : "/signup"}>
          {signup ? "Sign in" : "Create an account"}
        </Link>
      </p>
      <form onSubmit={submit}>
        <label htmlFor="email">Email address</label>
        <input
          name="email"
          id="email"
          required
          type="email"
          autoComplete="username"
          maxLength={254}
        />
        <label htmlFor="password">Password</label>
        <div className={styles.password}>
          <input
            type={visible ? "text" : "password"}
            name="password"
            id="password"
            required
            minLength={signup ? 12 : 1}
            maxLength={256}
            autoComplete={signup ? "new-password" : "current-password"}
          />
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => toggle(!visible)}
          >
            {visible ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {signup ? (
          <>
            <small>At least 12 characters</small>
            <label htmlFor="confirm">Confirm password</label>
            <input
              name="confirm"
              id="confirm"
              type={visible ? "text" : "password"}
              required
              autoComplete="new-password"
              maxLength={256}
            />
            <p>
              Read our{" "}
              <Link className="line" href="/privacy-policy">
                privacy policy
              </Link>{" "}
              and{" "}
              <Link className="line" href="/terms-of-service">
                terms
              </Link>
              .
            </p>
          </>
        ) : (
          <Link className="line" href="/forgot-password">
            Forgot your password?
          </Link>
        )}
        {error && (
          <p className={styles.issue} role="alert">
            {error}
          </p>
        )}
        <button className="cta" disabled={pending} type="submit">
          {pending ? "Please wait…" : signup ? "Create account" : "Sign in"}{" "}
          <ArrowRight size={18} />
        </button>
      </form>
    </section>
  );
}

export function SignOut() {
  const [error, setError] = useState(false);
  return (
    <>
      <button
        className="line"
        onClick={async () => {
          try {
            const res = await fetch("/api/auth/logout", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: "{}",
            });
            if (res.ok) {
              window.location.replace("/login");
              return;
            }
          } catch {}
          setError(true);
        }}
      >
        Sign out
      </button>
      {error && <p role="alert">Couldn’t sign out. Please retry.</p>}
    </>
  );
}
