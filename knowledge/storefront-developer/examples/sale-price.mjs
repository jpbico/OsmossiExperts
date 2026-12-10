// Sale-price display for a product card: money in integer cents, never floats.
// A discount shows only when it is active now and the product is eligible.
// Run tests: node --test knowledge/storefront-developer/examples/sale-price.test.mjs
export function toCents(amount) {
  // Shopify sends money as a decimal string, e.g. "48.00".
  const [whole, frac = ""] = String(amount).split(".");
  return Number(whole) * 100 + Number((frac + "00").slice(0, 2));
}
export function formatUSD(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
export function salePrice({ priceCents, discount, now = new Date() }) {
  if (!discount) return { finalCents: priceCents, onSale: false };
  const started = !discount.startsAt || new Date(discount.startsAt) <= now;
  const notEnded = !discount.endsAt || now < new Date(discount.endsAt);
  if (!started || !notEnded || !discount.eligible) return { finalCents: priceCents, onSale: false };
  const off = Math.round((priceCents * discount.percent) / 100);
  return { finalCents: priceCents - off, onSale: true, wasCents: priceCents };
}
