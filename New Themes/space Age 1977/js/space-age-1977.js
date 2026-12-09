/* ==========================================================================
   Space Age 1977 — Companion Micro-Interactions & Mode Toggle
   Progressively enhances mode switching, mobile nav, tabs, counters,
   trajectory telemetry waypoints, and sample forms.
   Everything remains accessible and legible without JavaScript.
   ========================================================================== */
(function () {
  "use strict";

  var html = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var storageKey = "sk-mode-space-age-1977";

  /* ------------------------------------------------------------------
     1. Light / Dark Mode Persistence & Toggle
     ------------------------------------------------------------------ */
  var savedMode = null;
  try {
    savedMode = localStorage.getItem(storageKey);
  } catch (_) {
    savedMode = null;
  }

  if (savedMode === "light" || savedMode === "dark") {
    html.dataset.skMode = savedMode;
  } else if (html.dataset.skMode !== "light" && html.dataset.skMode !== "dark") {
    html.dataset.skMode = "dark";
  }

  var modeButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-sk-mode-toggle], [data-theme-mode-toggle]")
  );

  function syncModeButtons() {
    var isLight = html.dataset.skMode === "light";
    modeButtons.forEach(function (btn) {
      btn.textContent = isLight ? "Use dark mode" : "Use light mode";
      btn.setAttribute("aria-pressed", String(isLight));
    });
  }

  if (modeButtons.length) {
    syncModeButtons();
    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        html.dataset.skMode = html.dataset.skMode === "light" ? "dark" : "light";
        try {
          localStorage.setItem(storageKey, html.dataset.skMode);
        } catch (_) {}
        syncModeButtons();
      });
    });
  }

  /* ------------------------------------------------------------------
     2. Responsive Mobile Navigation Drawer
     ------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------
     3. Accessible Tabs (.tabs & .lib-tabs)
     ------------------------------------------------------------------ */
  function initTabGroup(container, tabSelector, panelResolver) {
    var tabs = Array.prototype.slice.call(container.querySelectorAll(tabSelector));
    if (tabs.length < 2) return;

    function activate(targetTab, moveFocus) {
      tabs.forEach(function (tab) {
        var active = tab === targetTab;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        var panel = panelResolver(tab);
        if (panel) {
          panel.hidden = !active;
          panel.classList.toggle("is-active", active);
        }
      });
      if (moveFocus) targetTab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      tab.addEventListener("click", function () {
        activate(tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        var nextIndex = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }
        if (nextIndex === null) return;
        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });
  }

  document.querySelectorAll(".tabs").forEach(function (root) {
    initTabGroup(root, ".tab", function (tab) {
      var id = tab.getAttribute("aria-controls");
      return id ? document.getElementById(id) : null;
    });
  });

  document.querySelectorAll(".lib-tabs").forEach(function (tablist) {
    initTabGroup(tablist, ".lib-tab", function (tab) {
      return document.getElementById("panel-" + tab.dataset.tab);
    });
  });

  /* ------------------------------------------------------------------
     4. Scroll Reveal (.reveal)
     ------------------------------------------------------------------ */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reveals.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) {
        el.classList.add("reveal-visible");
      });
    } else {
      var revealIo = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("reveal-visible");
            revealIo.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach(function (el) {
        revealIo.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------
     5. Animated Stat Counters (.stat-value[data-count])
     ------------------------------------------------------------------ */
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
    var counterIo = new IntersectionObserver(
      function (entries) {
        if (!entries[0].isIntersecting) return;
        counterIo.disconnect();
        var start = performance.now();
        var duration = 1200;
        function tick(now) {
          var progress = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          render(target * eased);
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    counterIo.observe(el);
  });

  /* ------------------------------------------------------------------
     6. Interactive Voyager Trajectory Waypoints
     ------------------------------------------------------------------ */
  var waypointData = {
    earth: {
      code: "LAUNCH · AUG–SEP 1977",
      title: "Cape Canaveral · LC-41",
      summary: "Voyager 2 lifted off August 20, 1977, followed by Voyager 1 on September 5 aboard Titan IIIE / Centaur rockets.",
      metrics: ["5.2 AU to Jupiter", "Titan IIIE", "722 kg Probe"]
    },
    jupiter: {
      code: "ENCOUNTER 01 · MAR / JUL 1979",
      title: "Jupiter System",
      summary: "Discovered active sulfur volcanoes on Io, mapped the Great Red Spot eddies, and revealed Jupiter's faint dust ring.",
      metrics: ["349,000 km closest", "Io volcanism", "Gravity assist"]
    },
    saturn: {
      code: "ENCOUNTER 02 · NOV 1980 / AUG 1981",
      title: "Saturn & Titan",
      summary: "Voyager 1 tilted northward after inspecting Titan's dense nitrogen haze; Voyager 2 continued along the Grand Tour.",
      metrics: ["1,000+ ring ringlets", "Titan flyby", "64,000 km"]
    },
    uranus: {
      code: "ENCOUNTER 03 · JAN 1986",
      title: "Uranus (Voyager 2)",
      summary: "First-ever flyby of the tilted ice giant: 10 new moons, two new rings, and a magnetosphere offset by 59 degrees.",
      metrics: ["81,500 km flyby", "10 new moons", "97.7° axial tilt"]
    },
    neptune: {
      code: "ENCOUNTER 04 · AUG 1989",
      title: "Neptune & Triton",
      summary: "Skimmed 4,950 km above Neptune's north pole, recording 2,100 km/h supersonic winds and nitrogen geysers on Triton.",
      metrics: ["4,950 km altitude", "Great Dark Spot", "Triton geysers"]
    },
    interstellar: {
      code: "HELIOPAUSE · 2012 / 2018",
      title: "Interstellar Medium",
      summary: "Both spacecraft crossed the heliopause and still transmit plasma-wave telemetry across billions of kilometers.",
      metrics: ["166+ AU", "23+ hrs light time", "Golden Record"]
    }
  };

  var readout = document.querySelector("[data-trajectory-readout]");
  var waypoints = Array.prototype.slice.call(document.querySelectorAll(".waypoint-btn[data-planet]"));

  function selectWaypoint(btn) {
    var key = btn.dataset.planet;
    var info = waypointData[key];
    if (!info || !readout) return;

    waypoints.forEach(function (item) {
      var active = item === btn;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    var codeEl = readout.querySelector("[data-wp-code]");
    var titleEl = readout.querySelector("[data-wp-title]");
    var descEl = readout.querySelector("[data-wp-desc]");
    var pillsEl = readout.querySelector("[data-wp-pills]");

    if (codeEl) codeEl.textContent = info.code;
    if (titleEl) titleEl.textContent = info.title;
    if (descEl) descEl.textContent = info.summary;
    if (pillsEl) {
      pillsEl.innerHTML = "";
      info.metrics.forEach(function (metric) {
        var span = document.createElement("span");
        span.className = "badge badge-accent";
        span.textContent = metric;
        pillsEl.appendChild(span);
      });
    }
  }

  if (waypoints.length && readout) {
    waypoints.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectWaypoint(btn);
      });
      btn.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectWaypoint(btn);
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     7. Toast Helper & Demo Form Feedback
     ------------------------------------------------------------------ */
  function showToast(message) {
    var container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 4200);
  }

  document.querySelectorAll(".contact-card").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = form.querySelector(".form-note");
      var invalidField = form.querySelector(":invalid");
      if (invalidField) {
        if (note) note.textContent = "Please complete all required fields with a valid address before sending.";
        invalidField.focus();
        return;
      }
      if (note) {
        note.textContent = "Transmission logged. Connect this sample form to your own endpoint to receive dispatches.";
      }
      showToast("Signal received — Space Age 1977 demo dispatch logged.");
    });
  });
})();
