"""Margin check before a discount: Osmossi's floor is a 30% margin after the 12.5%
Section 301 tariff on Colombian goods (context/). Money in integer cents.
Run: python3 knowledge/growth-planner/examples/margin_check.py"""

TARIFF = 0.125
FLOOR = 0.30

def landed_cost_cents(product_cost_cents: int, freight_cents: int) -> int:
    # tariff applies to the product's customs value, not to freight
    return product_cost_cents + round(product_cost_cents * TARIFF) + freight_cents

def margin(price_cents: int, cost_cents: int) -> float:
    return (price_cents - cost_cents) / price_cents

def max_discount_pct(price_cents: int, cost_cents: int) -> int:
    """Largest whole-percent discount that keeps margin >= FLOOR."""
    best = 0
    for pct in range(0, 100):
        sale = price_cents - round(price_cents * pct / 100)
        if sale > 0 and margin(sale, cost_cents) >= FLOOR:
            best = pct
    return best

if __name__ == "__main__":
    cost = landed_cost_cents(product_cost_cents=2400, freight_cents=300)   # $24 bag + $3 freight
    price = 6800                                                           # $68 retail
    assert cost == 3000, cost
    print(f"landed cost ${cost/100:.2f}; margin at full price {margin(price, cost):.1%}")
    for pct in (10, 20, 40):
        sale = price - round(price * pct / 100)
        m = margin(sale, cost)
        print(f"{pct}% off -> ${sale/100:.2f}, margin {m:.1%} {'OK' if m >= FLOOR else 'BELOW FLOOR'}")
    best = max_discount_pct(price, cost)
    assert best == 36, best
    print(f"deepest discount that keeps a 30% margin: {best}%")
