// Osmossi partner policy: a return is split 70% to inventory, 30% to other contributions,
// each part shared pro-rata by partner balance. Integer cents; leftover cents go to the
// largest remainders so the parts always add up to the total exactly.
export function allocate(totalCents, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) throw new Error("weights must be positive");
  const raw = weights.map((w) => (totalCents * w) / sum);
  const out = raw.map(Math.floor);
  let left = totalCents - out.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; left > 0; k++, left--) out[order[k][1]] += 1;
  return out;
}
export function splitReturn(totalCents, inventoryBalances, otherBalances) {
  const inventoryCents = Math.round(totalCents * 0.7);
  const otherCents = totalCents - inventoryCents;
  return {
    inventoryCents, otherCents,
    inventory: allocate(inventoryCents, inventoryBalances),
    other: allocate(otherCents, otherBalances),
  };
}
