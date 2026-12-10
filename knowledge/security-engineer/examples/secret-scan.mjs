// Tiny pre-commit secret scan: flags strings that look like credentials before they
// reach git. OWASP's Secrets Management cheat sheet: secrets belong in a secrets store,
// never in code. Run: node knowledge/security-engineer/examples/secret-scan.mjs <files...>
// Demo with a fake secret: node knowledge/security-engineer/examples/secret-scan.demo.mjs
import { readFileSync } from "node:fs";
const RULES = [
  ["GitHub fine-grained token", /github_pat_[A-Za-z0-9_]{20,}/],
  ["GitHub classic token", /\bghp_[A-Za-z0-9]{36}\b/],
  ["Anthropic API key", /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ["Shopify Admin token", /\bshpat_[a-f0-9]{32}\b/],
  ["Private key block", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["Assigned secret", /\b(?:api[_-]?key|secret|password|token)\s*[:=]\s*["'][^"'\s]{12,}["']/i],
];
let found = 0;
for (const file of process.argv.slice(2)) {
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const [name, re] of RULES) if (re.test(line)) {
      found++; console.log(`${file}:${i + 1}  ${name}  (value not printed)`);
    }
  });
}
console.log(found ? `${found} possible secret(s): remove, rotate, use Lovable Cloud > Secrets` : "clean");
process.exitCode = found ? 1 : 0;
