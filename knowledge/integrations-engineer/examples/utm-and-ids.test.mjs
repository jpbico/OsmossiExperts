import test from "node:test";
import assert from "node:assert/strict";
import { withUtm, variantNumericId } from "./utm-and-ids.mjs";

test("adds UTMs and keeps existing query", () => {
  const u = withUtm("https://osmossi.com/shop?category=bags", { source: "Instagram", medium: "paid social", campaign: "Holiday Gifts" });
  const p = new URL(u).searchParams;
  assert.equal(p.get("category"), "bags");
  assert.equal(p.get("utm_source"), "instagram");
  assert.equal(p.get("utm_medium"), "paid-social");
  assert.equal(p.get("utm_campaign"), "holiday-gifts");
  assert.equal(p.has("utm_term"), false);
});
test("GID to numeric Meta content id", () => {
  assert.equal(variantNumericId("gid://shopify/ProductVariant/44556677889900"), "44556677889900");
  assert.throws(() => variantNumericId("gid://shopify/Product/1"));
});
