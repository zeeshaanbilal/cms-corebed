import "server-only";

// Only opt in after WooCommerce is configured to keep customer flows on the branded host.
export function customerSite() {
  const origin = process.env.COREBED_CUSTOMER_ORIGIN?.replace(/\/+$/, "");
  return origin &&
    /^https:\/\/(account|shop|checkout|secure|pay)\.corebed\.com$/.test(origin)
    ? origin
    : null;
}
