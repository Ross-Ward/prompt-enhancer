/* FOUNDRY-BUILT · Prompt Enhancer — shared core engine (pure, zero dependencies).
   Rule-based prompt rewriter: infers a role, structures the request, and appends
   constraints/format/tone. Runs entirely client-side ($0); an LLM polish step is
   optional and uses the user's own key. UMD: window.PromptCore / require. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PromptCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  const ROLES = [
    [/\b(code|function|bug|api|refactor|program|script|regex|sql)\b/i, "an expert senior software engineer"],
    [/\b(essay|article|blog|write|story|poem|copy|email|letter)\b/i, "a professional writer and editor"],
    [/\b(market|seo|ad|campaign|brand|growth|landing)\b/i, "a senior marketing strategist"],
    [/\b(design|ui|ux|layout|logo|color|figma)\b/i, "a senior product designer"],
    [/\b(data|analy|chart|statistic|dataset|sql|excel)\b/i, "a data analyst"],
    [/\b(teach|explain|learn|study|lesson|tutor)\b/i, "a patient expert teacher"],
    [/\b(plan|strategy|business|startup|roadmap)\b/i, "an experienced strategy consultant"]
  ];

  function inferRole(text) {
    for (const [re, role] of ROLES) if (re.test(text)) return role;
    return "an expert assistant";
  }

  function enhance(text, opts) {
    opts = opts || {};
    const raw = (text || "").trim();
    if (!raw) return "";
    const role = opts.role || inferRole(raw);
    const tone = opts.tone || "clear and professional";
    const format = opts.format || "well-structured prose with headings where helpful";
    const audience = opts.audience || "";
    const detail = opts.detail || "thorough but concise";

    const lines = [];
    lines.push(`You are ${role}.`);
    lines.push("");
    lines.push("# Task");
    lines.push(raw.replace(/\s+/g, " "));
    lines.push("");
    lines.push("# Requirements");
    const reqs = [
      `Be ${detail}; do not pad with filler.`,
      "Ask for any missing information before assuming, or state assumptions explicitly.",
      "Work step by step and show the reasoning that matters.",
      "Prefer concrete examples over abstract description."
    ];
    if (opts.examples) reqs.push("Include at least one worked example.");
    if (opts.constraints) reqs.push(opts.constraints);
    lines.push(...reqs.map(r => "- " + r));
    lines.push("");
    if (audience) { lines.push("# Audience"); lines.push(audience); lines.push(""); }
    lines.push("# Output format");
    lines.push(format);
    lines.push("");
    lines.push("# Tone");
    lines.push(tone);
    return lines.join("\n");
  }

  return { enhance, inferRole };
});
