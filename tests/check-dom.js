const fs = require("fs");
const path = require("path");
const assert = require("assert");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "script.js"), "utf8");

// 1. Verify every document.getElementById("...") in script.js exists in index.html
const idMatches = [...js.matchAll(/getElementById\(\s*["']([^"']+)["']\s*\)/g)].map((m) => m[1]);
assert(idMatches.length > 0, "Expected getElementById calls in script.js");

for (const id of new Set(idMatches)) {
  const pattern = new RegExp(`id=["']${id}["']`);
  assert(pattern.test(html), `Missing DOM id="${id}" in index.html required by script.js`);
}

// 2. Verify all local ./ asset & page references in index.html exist on disk
const localRefs = [...html.matchAll(/(?:src|href)=["'](\.\/[^"'#]+)["']/g)].map((m) => m[1]);
for (const rel of new Set(localRefs)) {
  const full = path.join(root, rel.replace(/^\.\//, ""));
  assert(fs.existsSync(full), `Missing local file referenced in index.html: ${rel}`);
}

console.log(`PASS: ${new Set(idMatches).size} DOM IDs and ${new Set(localRefs).size} local asset/page paths verified.`);
