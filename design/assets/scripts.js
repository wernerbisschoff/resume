/* Prototype interactions only. No analytics, no network requests, no storage. */
(() => {
  "use strict";

  /* Cambium loop tabs: Seed / Grow / Verify / Learn */
  const tablists = document.querySelectorAll('[data-tablist="loop"]');
  tablists.forEach((tablist) => {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    if (!tabs.length) return;

    const activate = (tab, moveFocus = false) => {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });
  });

  /* Cambium illustrative decision card — no state change, only explanatory feedback */
  const decisionMessages = {
    approve:
      "Prototype only — nothing was recorded. In Cambium, approval would proceed only while the proof, intent revision and repository state still match the consent.",
    changes:
      "Prototype only — nothing was sent. Requesting changes would preserve the rejected evidence and open a new intent revision; prior approval would not carry over.",
    question:
      "Prototype only — nothing was sent. Asking a question pauses the decision; a question never authorizes delivery."
  };
  document.querySelectorAll("[data-decision-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest("[data-decision-card]");
      const status = card && card.querySelector("[data-decision-status]");
      if (!status) return;
      const action = button.getAttribute("data-decision-action");
      status.textContent = decisionMessages[action] || "";
    });
  });

  /* Contact form: intentionally disconnected in the prototype */
  const form = document.querySelector("[data-prototype-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.dataset.state = "ok";
        status.textContent =
          "Prototype only: this message was not sent. Email contact@bisschoff.dev directly, or review the production form notes in the handoff.";
      }
    });
  }

  /* Field notes: keep wide tables and code blocks inside the reading column */
  document.querySelectorAll(".note-body table").forEach((table) => {
    const scroller = document.createElement("div");
    scroller.className = "table-scroll";
    scroller.tabIndex = 0;
    scroller.setAttribute("role", "region");
    scroller.setAttribute("aria-label", "Scrollable table");
    table.parentNode.insertBefore(scroller, table);
    scroller.appendChild(table);
  });
  document.querySelectorAll(".note-body pre").forEach((pre) => {
    if (pre.scrollWidth > pre.clientWidth) {
      pre.tabIndex = 0;
      pre.setAttribute("aria-label", "Scrollable code block");
    }
  });
})();
