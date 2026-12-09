/* Shared theme interactions: persistent mode toggle, accessible tabs, and a small sample form response. */
(function () {
  "use strict";
  var html = document.documentElement;
  var toggle = document.querySelector("[data-sk-mode-toggle], [data-theme-mode-toggle]");
  var sheet = Array.from(document.querySelectorAll("link[rel=stylesheet]")).map(function (link) { return link.getAttribute("href") || ""; }).find(function (href) { return /\/css\/[^/]+\.css(?:$|\?)/.test(href); }) || "theme";
  var scriptSource = document.currentScript && document.currentScript.src || "";
  var themeName = (scriptSource.match(/\/([^/]+)\.js(?:$|\?)/) || sheet.match(/\/css\/([^/]+)\.css/) || [])[1] || "theme";
  var key = "sk-mode-" + themeName;
  var mode;
  try { mode = localStorage.getItem(key); } catch (_) { mode = null; }
  if (mode === "light" || mode === "dark") html.dataset.skMode = mode;
  else if (html.dataset.skMode !== "light" && html.dataset.skMode !== "dark") html.dataset.skMode = ["verdant", "paperfolk", "swiss-grid"].includes(themeName) ? "light" : "dark";

  if (toggle) {
    function syncToggle() {
      var light = html.dataset.skMode === "light";
      toggle.textContent = light ? "Use dark mode" : "Use light mode";
      toggle.setAttribute("aria-pressed", String(light));
    }
    syncToggle();
    toggle.addEventListener("click", function () {
      html.dataset.skMode = html.dataset.skMode === "light" ? "dark" : "light";
      try { localStorage.setItem(key, html.dataset.skMode); } catch (_) {}
      syncToggle();
    });
  }

  var hamburger = document.querySelector('.nav-hamburger');
  var navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var open = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('click', function (e) {
      if (!hamburger.closest('.nav')?.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  document.querySelectorAll(".lib-tabs").forEach(function (tablist) {
    var tabs = Array.from(tablist.querySelectorAll(".lib-tab"));
    function activate(tab, focus) {
      tabs.forEach(function (item) {
        var active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        var panel = document.getElementById("panel-" + item.dataset.tab);
        if (panel) panel.hidden = !active;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { activate(tab, false); });
      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        activate(tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length], true);
      });
    });
  });

  document.querySelectorAll(".contact-card").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = form.querySelector(".form-note");
      if (note) note.textContent = "Thanks. Connect this sample form to your own endpoint to receive messages.";
    });
  });
})();
/* ============================================================
   SkinKit extended kit behaviors — shared by this theme package.
   Progressively enhances .tabs and .stat-value[data-count].
   Everything stays fully functional without JavaScript.
   ============================================================ */
(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Accessible tabs: click + arrow-key navigation, hidden panels. */
  document.querySelectorAll(".tabs").forEach((root) => {
    const tabs = [...root.querySelectorAll(".tab")];
    const panels = [...root.querySelectorAll(".tab-panel")];
    if (tabs.length < 2) return;
    const select = (tab, focus) => {
      tabs.forEach((item) => {
        const on = item === tab;
        item.setAttribute("aria-selected", String(on));
        item.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel) => {
        const on = panel.id === tab.getAttribute("aria-controls");
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, index) => {
      tab.setAttribute("tabindex", tab.getAttribute("aria-selected") === "true" ? "0" : "-1");
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        const dir = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
          : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
        if (!dir) return;
        event.preventDefault();
        select(tabs[(index + dir + tabs.length) % tabs.length], true);
      });
    });
  });

  /* One-shot animated counters; final value is the server-rendered text. */
  document.querySelectorAll(".stat-value[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target) || reduceMotion || !("IntersectionObserver" in window)) return;
    const render = (n) => {
      el.textContent = Number.isInteger(target) ? String(Math.round(n)) : String(Number(n.toFixed(1)));
    };
    render(0);
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        render(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
  });
})();
