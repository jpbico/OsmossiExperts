# Example: one purchase-intent event sent from browser and server, deduplicated

Rule used: docs/meta-capi-deduplication.md (same `event_name` + `event_id`, within 48 h).

Browser (only after cookie consent and no GPC):
```js
fbq('track', 'AddToCart', { content_ids: ['44556677889900'], content_type: 'product', value: 68, currency: 'USD' },
    { eventID: 'atc-7f3c2b' });
```
Server (Conversions API) sends the same pair:
```json
{ "event_name": "AddToCart", "event_id": "atc-7f3c2b", "action_source": "website", "event_time": 1765390000 }
```
Meta keeps one. Today Osmossi sends Pixel only; any CAPI addition needs this pairing and the same consent check.
