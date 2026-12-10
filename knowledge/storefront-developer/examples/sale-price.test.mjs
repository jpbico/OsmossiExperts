import test from "node:test";
import assert from "node:assert/strict";
import { toCents, formatUSD, salePrice } from "./sale-price.mjs";

test("parses Shopify money strings into cents", () => {
  assert.equal(toCents("48.00"), 4800);
  assert.equal(toCents("19.9"), 1990);
  assert.equal(toCents("7"), 700);
});
test("active, eligible discount shows a sale price", () => {
  const r = salePrice({ priceCents: 4800, discount: { percent: 20, eligible: true,
    startsAt: "2026-12-01T00:00:00Z", endsAt: "2026-12-31T00:00:00Z" }, now: new Date("2026-12-10T12:00:00Z") });
  assert.deepEqual(r, { finalCents: 3840, onSale: true, wasCents: 4800 });
  assert.equal(formatUSD(r.finalCents), "$38.40");
});
test("ended discount shows the normal price", () => {
  const r = salePrice({ priceCents: 4800, discount: { percent: 20, eligible: true,
    endsAt: "2026-12-05T00:00:00Z" }, now: new Date("2026-12-10T12:00:00Z") });
  assert.equal(r.onSale, false);
  assert.equal(r.finalCents, 4800);
});
test("product outside the discount's collection is not on sale", () => {
  assert.equal(salePrice({ priceCents: 4800, discount: { percent: 20, eligible: false } }).onSale, false);
});
