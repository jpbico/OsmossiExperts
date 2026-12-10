// Demo for secret-scan.mjs. The "bad" sample is built at run time in a temp folder, so
// no token-shaped string is ever stored in git (GitHub push protection blocks them, as it should).
// Run: node knowledge/security-engineer/examples/secret-scan.demo.mjs
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "secret-scan-"));
const bad = join(dir, "bad-config.ts");
writeFileSync(bad, `export const SHOPIFY_TOKEN = "${"shpat_" + "0".repeat(32)}";\nconst apiKey = "FAKE-not-a-real-key-123456";\n`);
const run = (f) => { try { return [0, execFileSync("node", [join(here, "secret-scan.mjs"), f]).toString()]; }
                     catch (e) { return [e.status, e.stdout.toString()]; } };
const [badCode, badOut] = run(bad);
const [goodCode, goodOut] = run(join(here, "samples", "good-config.ts"));
rmSync(dir, { recursive: true });
console.log("bad sample:\n" + badOut.replaceAll(dir, "<tmp>") + "good sample: " + goodOut);
if (badCode !== 1 || goodCode !== 0) { console.error("demo FAILED"); process.exit(1); }
console.log("demo PASS: fake secrets flagged, clean file passes");
