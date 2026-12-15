import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

// Use the shop's own WooCommerce customer forms. No admin API keys, JWT
// plugin, password storage, or client-side requests to WordPress are needed.
const shop = "https://cms.corebed.com";
const account = shop + "/my-account/";
const cookieName = "__Host-corebed-member";
const sessionPattern = /^wordpress_logged_in_[a-f0-9]{32}=[^;,\s\x00-\x1f]+$/i;

function requestShop(url: string, session?: string, form?: URLSearchParams) {
  return fetch(url, {
    method: form ? "POST" : "GET",
    cache: "no-store",
    redirect: "manual",
    signal: AbortSignal.timeout(12000),
    headers: {
      Accept: "text/html",
      ...(session ? { Cookie: session } : {}),
      ...(form ? { Origin: shop, Referer: account } : {}),
    },
    body: form,
  });
}

function field(html: string, name: string) {
  const input = html
    .match(/<input\b[^>]*>/gi)
    ?.find(
      (tag) =>
        tag.includes('name="' + name + '"') ||
        tag.includes("name='" + name + "'"),
    );
  return input?.match(/\bvalue=["']([a-zA-Z0-9_-]+)["']/i)?.[1];
}

async function sessionCookie() {
  const value = (await cookies()).get(cookieName)?.value;
  return value && sessionPattern.test(value) ? value : undefined;
}

// Verify against WooCommerce on each account view. Never trust a browser-supplied identity.
async function dashboard(session: string) {
  const res = await requestShop(account, session);
  if (!res.ok) return null;
  const html = await res.text();
  if (
    !html.includes("woocommerce-MyAccount-navigation") ||
    html.includes("woocommerce-form-login")
  )
    return null;
  const logout = html.match(
    /\/my-account\/customer-logout\/\?_wpnonce=([a-zA-Z0-9]+)/,
  )?.[1];
  return { logout };
}

export async function signedIn() {
  const session = await sessionCookie();
  if (!session) return false;
  try {
    return Boolean(await dashboard(session));
  } catch {
    return null;
  }
}

const attempts = new Map<string, { count: number; until: number }>();
function limited(req: Request, action: string) {
  // Per-instance burst limit in addition to the store's own checks.
  const address =
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "local";
  const key = action + ":" + address;
  const now = Date.now();
  if (attempts.size > 5000)
    for (const [id, item] of attempts)
      if (item.until <= now) attempts.delete(id);
  let window = attempts.get(key);
  if (!window || window.until <= now) {
    window = { count: 0, until: now + 600000 };
    attempts.set(key, window);
  }
  return ++window.count > (action === "register" ? 5 : 12);
}
const options = {
  httpOnly: true,
  secure: true,
  sameSite: "lax" as const,
  path: "/",
};
function reply(status: number, error?: string) {
  return NextResponse.json(error ? { error } : { success: true }, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}
const credentials = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
});
export async function customerAction(
  req: Request,
  action: "register" | "login" | "logout",
) {
  const host = req.headers.get("host");
  const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host || "");
  const expectedOrigin = (local ? "http://" : "https://") + host;
  if (
    !host ||
    req.headers.get("origin") !== expectedOrigin ||
    req.headers.get("content-type")?.split(";")[0] !== "application/json"
  )
    return reply(403, "Please reload this page before continuing.");
  if (action === "logout") {
    const session = await sessionCookie();
    const response = reply(200);
    response.cookies.set(cookieName, "", { ...options, maxAge: 0 });
    if (session) {
      try {
        const data = await dashboard(session);
        if (data?.logout)
          await requestShop(
            account + "customer-logout/?_wpnonce=" + data.logout,
            session,
          );
      } catch {
        /* Clear this browser's session even if the shop is offline. */
      }
    }
    return response;
  }
  if (limited(req, action))
    return reply(
      429,
      "Too many attempts. Please wait ten minutes and try again.",
    );
  if (Number(req.headers.get("content-length")) > 4096)
    return reply(413, "Please check your details.");
  const input = credentials.safeParse(await req.json().catch(() => null));
  if (!input.success) return reply(400, "Enter a valid email and password.");
  const { email, password } = input.data;
  const registering = action === "register";
  if (registering && (password.length < 12 || password.trim() !== password))
    return reply(
      400,
      "Use at least 12 characters without leading or trailing spaces.",
    );
  const unavailable =
    "Account service is temporarily unavailable. Please try again later.";
  try {
    const page = await requestShop(account);
    if (!page.ok) return reply(503, unavailable);
    const name = "woocommerce-" + action + "-nonce";
    const nonce = field(await page.text(), name);
    if (!nonce) return reply(503, unavailable);
    const form = new URLSearchParams({
      [name]: nonce,
      [action]: registering ? "Register" : "Log in",
      [registering ? "email" : "username"]: email,
      password,
      _wp_http_referer: "/my-account/",
    });
    const result = await requestShop(account, undefined, form);
    if (result.status >= 400) return reply(503, unavailable);
    const session = result.headers
      .getSetCookie()
      .map((header) => header.split(";")[0])
      .find((pair) => sessionPattern.test(pair));
    if (!session) {
      return registering
        ? reply(
            400,
            "We couldn’t complete signup. Check your email or try signing in if you already have an account.",
          )
        : reply(401, "We couldn’t sign you in. Check your email and password.");
    }
    if (!(await dashboard(session))) return reply(503, unavailable);
    const response = reply(registering ? 201 : 200);
    response.cookies.set(cookieName, session, {
      ...options,
      maxAge: 60 * 60 * 24,
    });
    return response;
  } catch {
    return reply(503, unavailable);
  }
}
