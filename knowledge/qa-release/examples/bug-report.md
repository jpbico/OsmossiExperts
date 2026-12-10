# Example: a good bug report

**Title:** Add to bag is below the fold on iPhone 13 for products with tall photos
**Where:** storefront, /product/<any handle with a portrait photo>, iPhone 13 emulation (390x844), es and en
**Steps:** 1. open product 2. don't scroll
**Expected:** Add to bag visible in the first screen (release-check item)
**Actual:** button starts at y=912; hidden until scroll
**Evidence:** screenshot `docs/dev/qa/<date>-buy-button.png`; script `mobile-buy-button.check.mjs` prints FAIL
**Severity:** high (blocks purchase intent on mobile); **not** a data or security issue
**Owner:** storefront-developer; **re-test:** same script + desktop 1440x900
