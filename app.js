/* FOUNDRY-BUILT · AI Prompt Enhancer — Foundry Tools (web). Uses PromptCore.
   Rule-based prompt structuring, 100% client-side. (No LLM call, no key, no cost.) */
(function () {
  "use strict";
  const { el, copy } = RW;
  const app = document.getElementById("app");

  function render() {
    app.replaceChildren(el("div.rw-card", null,
      el("div.rw-field", null, el("label.rw-label", null, "Your rough prompt"),
        el("textarea", { id: "in", placeholder: "e.g. write a blog post about coffee", style: { minHeight: "110px" }, oninput: run })),
      el("div.rw-grid.cols-2", null,
        el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Role (auto if blank)"),
          el("input", { id: "role", type: "text", placeholder: "auto-detected", oninput: run })),
        el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Tone"),
          el("input", { id: "tone", type: "text", value: "clear and professional", oninput: run }))),
      el("div.rw-grid.cols-2", null,
        el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Output format"),
          el("input", { id: "format", type: "text", value: "well-structured prose with headings where helpful", oninput: run })),
        el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Audience (optional)"),
          el("input", { id: "audience", type: "text", oninput: run }))),
      el("label", { style: { display: "flex", gap: ".4rem", alignItems: "center", fontWeight: "600" } },
        el("input", { id: "examples", type: "checkbox", onchange: run }), "Require a worked example")),
      el("div.rw-card", null,
        el("div.rw-row", { style: { marginBottom: ".5rem" } }, el("label.rw-label", { style: { margin: 0, flex: 1 } }, "Enhanced prompt"),
          el("button.rw-btn", { onclick: () => copy(document.getElementById("out").value) }, "Copy")),
        el("textarea", { id: "out", readonly: "", style: { minHeight: "280px" } })));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    document.getElementById("in").value = "write a blog post about coffee brewing";
    run();
  }
  function run() {
    const g = id => document.getElementById(id).value;
    document.getElementById("out").value = PromptCore.enhance(g("in"), {
      role: g("role"), tone: g("tone"), format: g("format"), audience: g("audience"),
      examples: document.getElementById("examples").checked
    });
  }
  render();
})();
