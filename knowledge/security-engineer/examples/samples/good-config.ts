// Good: the code names the secret; the value lives in the platform's secret store.
export const shopifyToken = Deno.env.get("SHOPIFY_ADMIN_TOKEN");
