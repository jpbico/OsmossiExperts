// 1) Build campaign URLs with GA4's UTM parameters (lower-case, consistent names).
// 2) Map a Shopify variant GID to the numeric id Meta expects as content_ids.
export function withUtm(url, { source, medium, campaign, content, term }) {
  const u = new URL(url);
  const set = (k, v) => v && u.searchParams.set(k, String(v).trim().toLowerCase().replace(/\s+/g, "-"));
  set("utm_source", source); set("utm_medium", medium); set("utm_campaign", campaign);
  set("utm_content", content); set("utm_term", term);
  return u.toString();
}
export function variantNumericId(gid) {
  const m = /^gid:\/\/shopify\/ProductVariant\/(\d+)$/.exec(gid);
  if (!m) throw new Error(`not a ProductVariant GID: ${gid}`);
  return m[1];
}
