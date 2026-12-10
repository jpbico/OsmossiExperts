# Example: hand-off after a cart change

**Spec:** phone-buy-button-visible. **Repo:** osmossi-storefront, branch merged to main after tests.
**What changed:** `addToCart` returns `{ ok, added, reason }`; the drawer says "Added" only when `added > 0`; tracking fires only then (AGENTS.md rule).
**Tests:** `npm test` passes, including new cases: stock cap reached (added=0, no tracking), network error (ok=false, message shown).
**Not done:** no publish (Juan Pablo decides). No function redeploy needed.
**For qa-release:** run the mobile buy-button check and the bag on iPhone 13 + desktop.
**For insights:** add_to_cart counts may drop slightly: failed adds no longer count.
