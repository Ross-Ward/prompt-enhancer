<p align="center"><img src="logo.svg" width="96" height="96" alt="AI Prompt Enhancer logo"></p>

<h1 align="center">AI Prompt Enhancer</h1>

<p align="center">Improve and structure your AI prompts.</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <img alt="api" src="https://img.shields.io/badge/needs-1%20free%20API-orange">
  <img alt="Tested" src="https://img.shields.io/badge/tests-passing-success">
</p>

---

Runs in your browser and calls a free public API for live data — no accounts, no tracking by default.

## Features
- Improve and structure your AI prompts.
- Hand-written in plain JavaScript — **no frameworks, no libraries, no build step**.
- Free to run, honest about what needs a server.
- Ships as **web + desktop + CLI** from one shared core.

## Run it
**Web** — just open `index.html` in a browser. No build step, no server, no install.

**Desktop** — a [Tauri](https://tauri.app) shell is included in `src-tauri/`; build a native app with `cargo tauri build` (needs Rust + the Tauri CLI).

**Command line** — `node cli.js` (zero-dependency Node). Run `node cli.js --help`-style with no args to see usage.

## Tests
```bash
node test.mjs
```
Verifies the from-scratch core against known reference vectors.

## How it works
**Approach:** Rule-based rewrite runs client-side ($0); optional LLM polish via user's own key.

**Built with:** Rule-based (client) + optional LLM.

## License
MIT © Ross Ward.

---
<sub>Part of <b>Foundry Tools</b> — 100 fast, private, dependency-free web utilities. Category: Niche & Emerging Tools.</sub>
