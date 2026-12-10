# Example: welcome email checklist (CAN-SPAM + store rules)

Rule used: docs/can-spam.md.
- [ ] From name "Osmossi", real reply address
- [ ] Subject matches the content (e.g. "Your 10% welcome code")
- [ ] Identified as a promotional message
- [ ] Postal address in the footer
- [ ] Unsubscribe link works (/account/unsubscribe flow)
- [ ] Button link uses `?discount=WELCOME10` and UTMs; code only applies to welcome10-eligible products: say "on full-price items"
