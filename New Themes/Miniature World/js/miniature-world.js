/* ==========================================================================
   Miniature World — Progressive Enhancement Script
   Handles light/dark mode persistence, mobile nav drawer, demo form feedback,
   and standard SkinKit tabs & counters. Accessible without JavaScript.
   ========================================================================== */
(function () {
  "use strict";

  var html = document.documentElement;
  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var storageKey = "sk-mode-miniature-world";

  /* 1. Light / Dark Mode Persistence & Toggle (Light Mode Default) */
  var savedMode = null;
  try {
    savedMode = localStorage.getItem(storageKey);
  } catch (_) {
    savedMode = null;
  }

  if (savedMode === "light" || savedMode === "dark") {
    html.dataset.skMode = savedMode;
  } else if (html.dataset.skMode !== "light" && html.dataset.skMode !== "dark") {
    html.dataset.skMode = "light";
  }

  var modeButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-sk-mode-toggle], [data-theme-mode-toggle]")
  );

  function syncModeButtons() {
    var isDark = html.dataset.skMode === "dark";
    modeButtons.forEach(function (btn) {
      btn.textContent = isDark ? "Use light mode" : "Use dark mode";
      btn.setAttribute("aria-pressed", String(isDark));
    });
  }

  if (modeButtons.length) {
    syncModeButtons();
    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        html.dataset.skMode = html.dataset.skMode === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(storageKey, html.dataset.skMode);
        } catch (_) {}
        syncModeButtons();
      });
    });
  }

  /* 2. Responsive Mobile Navigation Drawer */
  var hamburger = document.querySelector(".nav-hamburger");
  var navLinks = document.querySelector(".nav-links");

  function setNavOpen(open) {
    if (!hamburger || !navLinks) return;
    hamburger.classList.toggle("open", open);
    navLinks.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      setNavOpen(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      var navRoot = hamburger.closest(".nav");
      if (navLinks.classList.contains("open") && (!navRoot || !navRoot.contains(event.target))) {
        setNavOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setNavOpen(false);
        hamburger.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && navLinks.classList.contains("open")) {
        setNavOpen(false);
      }
    });
  }

  /* 3. Demo Form Feedback */
  document.querySelectorAll(".contact-card").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = form.querySelector(".form-note");
      var invalidField = form.querySelector(":invalid");
      if (invalidField) {
        if (note) {
          note.textContent = "Please complete all required fields with a valid email.";
        }
        invalidField.focus();
        return;
      }
      if (note) {
        note.textContent = "Thanks. Connect this sample form to your own endpoint to receive messages.";
      }
    });
  });

  /* 4. Standard SkinKit Tabs (.tabs) */
  document.querySelectorAll(".tabs").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll(".tab"));
    var panels = Array.prototype.slice.call(root.querySelectorAll(".tab-panel"));
    if (tabs.length < 2) return;

    function select(tab, moveFocus) {
      tabs.forEach(function (item) {
        var on = item === tab;
        item.setAttribute("aria-selected", String(on));
        item.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel) {
        var on = panel.id === tab.getAttribute("aria-controls");
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      tab.addEventListener("click", function () {
        select(tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        var dir =
          event.key === "ArrowRight" || event.key === "ArrowDown"
            ? 1
            : event.key === "ArrowLeft" || event.key === "ArrowUp"
              ? -1
              : 0;
        if (!dir) return;
        event.preventDefault();
        select(tabs[(index + dir + tabs.length) % tabs.length], true);
      });
    });
  });

  /* 5. Standard SkinKit Counters (.stat-value[data-count]) */
  document.querySelectorAll(".stat-value[data-count]").forEach(function (el) {
    var target = Number(el.dataset.count);
    var suffix = el.dataset.suffix || "";
    if (!Number.isFinite(target) || reduceMotion || !("IntersectionObserver" in window)) return;

    function render(value) {
      var formatted = Number.isInteger(target)
        ? String(Math.round(value))
        : String(Number(value.toFixed(1)));
      el.textContent = formatted + suffix;
    }

    render(0);
    var io = new IntersectionObserver(
      function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        var start = performance.now();
        var duration = 1100;
        function tick(now) {
          var progress = Math.min((now - start) / duration, 1);
          render(target * (1 - Math.pow(1 - progress, 3)));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
  });
})();
