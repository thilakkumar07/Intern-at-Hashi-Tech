(() => {
  const root = document.documentElement;
  const button = document.querySelector('[data-sk-mode-toggle]');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  const storageKey = 'sk-mode-y2k';

  let mode = root.dataset.skMode || 'light';
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') mode = saved;
  } catch {
    // The theme still works when storage is unavailable.
  }
  root.dataset.skMode = mode;

  const syncButton = () => {
    if (!button) return;
    const isLight = root.dataset.skMode === 'light';
    button.textContent = isLight ? 'Use dark mode' : 'Use light mode';
    button.setAttribute('aria-pressed', String(!isLight));
  };

  syncButton();
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.closest('.nav')?.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open menu');
      }
    });
  }
  button?.addEventListener('click', () => {
    const isLight = root.dataset.skMode === 'light';
    root.dataset.skMode = isLight ? 'dark' : 'light';
    try { localStorage.setItem(storageKey, root.dataset.skMode); } catch {}
    syncButton();
  });
  document.querySelector('.contact-card')?.addEventListener('submit', event => {
    event.preventDefault();
    const note = event.currentTarget.querySelector('.form-note');
    if (note) note.textContent = 'Thanks. This demo form is ready for your own endpoint.';
  });
})();
/* SkinKit extended kit behaviors - shared by this theme package.
   Progressively enhances .tabs and .stat-value[data-count].
   Everything stays fully functional without JavaScript. */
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
