// WCAG 2.x contrast ratio for Osmossi brand pairs (context/brand.md).
// Run: node knowledge/ui-designer/examples/contrast-check.mjs
const hex = (h) => h.match(/\w\w/g).map((x) => parseInt(x, 16) / 255);
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [
  ["Navy #243A4A on white", "#243A4A", "#FFFFFF"],
  ["Green #3E5139 on Beige Sand", "#3E5139", "#D6C2A1"],
  ["Navy on Beige Sand", "#243A4A", "#D6C2A1"],
  ["Mustard Gold #C79A2E on white", "#C79A2E", "#FFFFFF"],
  ["White on Green", "#FFFFFF", "#3E5139"],
];
for (const [name, fg, bg] of pairs) {
  const r = ratio(fg, bg);
  const verdict = r >= 4.5 ? "PASS body text" : r >= 3 ? "large text / icons only" : "FAIL";
  console.log(`${name.padEnd(32)} ${r.toFixed(2)}:1  ${verdict}`);
}
