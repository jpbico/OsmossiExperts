"""Checks product-jsonld.json for the fields a merchant listing needs (name, image,
offers with price, priceCurrency and availability). It does not replace Google's
Rich Results Test. Run: python3 knowledge/store-conversion/examples/check-jsonld.py"""
import json, pathlib, re
d = json.loads((pathlib.Path(__file__).parent / "product-jsonld.json").read_text())
problems = []
if d.get("@type") != "Product": problems.append("@type must be Product")
for k in ("name", "image", "offers"):
    if not d.get(k): problems.append(f"missing {k}")
o = d.get("offers", {})
if not re.fullmatch(r"\d+(\.\d{2})?", str(o.get("price", ""))): problems.append("price must be a plain number like 68.00")
if not re.fullmatch(r"[A-Z]{3}", o.get("priceCurrency", "")): problems.append("priceCurrency must be ISO 4217, e.g. USD")
if not str(o.get("availability", "")).startswith("https://schema.org/"): problems.append("availability must be a schema.org URL")
print("PASS" if not problems else "FAIL: " + "; ".join(problems))
raise SystemExit(1 if problems else 0)
