#!/usr/bin/env node
/* FOUNDRY-BUILT · Prompt Enhancer — terminal surface. Zero deps.
     node cli.js "write a poem about the sea"
     echo "fix my python bug" | node cli.js --tone friendly */
const fs = require("fs");
const core = require("./core.js");
const a = process.argv.slice(2);
const get = k => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : null; };
const skip = new Set(); ["tone", "format", "role"].forEach(k => { const i = a.indexOf("--" + k); if (i >= 0) { skip.add(i); skip.add(i + 1); } });
const text = a.filter((_, i) => !skip.has(i)).join(" ") || fs.readFileSync(0, "utf8");
process.stdout.write(core.enhance(text, { tone: get("tone"), format: get("format"), role: get("role") }) + "\n");
