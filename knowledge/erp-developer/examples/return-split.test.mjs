import test from "node:test";
import assert from "node:assert/strict";
import { allocate, splitReturn } from "./return-split.mjs";

test("70/30 split of $1,000.01 keeps every cent", () => {
  const r = splitReturn(100001, [500000, 300000, 200000], [100, 100, 100]);
  assert.equal(r.inventoryCents + r.otherCents, 100001);
  assert.equal(r.inventoryCents, 70001);
  assert.equal(r.inventory.reduce((a, b) => a + b, 0), r.inventoryCents);
  assert.equal(r.other.reduce((a, b) => a + b, 0), r.otherCents);
});
test("pro-rata by balance", () => {
  assert.deepEqual(allocate(1000, [5, 3, 2]), [500, 300, 200]);
});
test("three equal partners: the odd cent goes to the first remainder", () => {
  assert.deepEqual(allocate(100, [1, 1, 1]), [34, 33, 33]);
});
test("refuses zero weights", () => {
  assert.throws(() => allocate(100, [0, 0]));
});
