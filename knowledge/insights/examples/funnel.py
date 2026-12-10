"""Weekly funnel from aggregated counts, with partner/test sessions removed first so the
owners' own browsing does not inflate conversion. Uses GA4's definition of an engaged
session (>10 s, or a key event, or 2+ page views) when sessions are given as rows.
Run: python3 knowledge/insights/examples/funnel.py"""

sessions = [  # aggregated, no personal data: (is_partner, seconds, page_views, key_event, added, purchased)
    (False, 4, 1, False, False, False),
    (False, 35, 3, False, True, False),
    (False, 12, 1, False, False, False),
    (False, 80, 5, True, True, True),
    (True, 300, 12, True, True, True),   # a partner testing checkout: excluded
    (False, 8, 2, False, False, False),
]

def engaged(s):
    _, secs, views, key, *_ = s
    return secs > 10 or key or views >= 2

shoppers = [s for s in sessions if not s[0]]
n = len(shoppers)
eng = sum(engaged(s) for s in shoppers)
atc = sum(s[4] for s in shoppers)
buy = sum(s[5] for s in shoppers)
print(f"sessions {n} | engagement rate {eng/n:.0%} | bounce rate {1-eng/n:.0%}")
print(f"add-to-cart rate {atc/n:.0%} | conversion rate {buy/n:.0%} | cart-to-order {buy/atc:.0%}")
assert (n, eng, atc, buy) == (5, 4, 2, 1)
