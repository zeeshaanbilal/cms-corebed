// WooCommerce now owns payment and order creation. Retire the old client order endpoint.
export function POST() {
  return Response.json({ error: "Please reload the checkout page to continue with WooCommerce." }, { status: 410 });
}
