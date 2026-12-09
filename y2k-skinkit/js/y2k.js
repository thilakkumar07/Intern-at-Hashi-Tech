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

  /* Accessible themed select dropdown: progressive enhancement over .select. */
  const selects = [...document.querySelectorAll("select.select:not([multiple])")];
  if (selects.length) {
    const svgNS = "http://www.w3.org/2000/svg";
    const makeIcon = (pathData) => {
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 16 16");
      svg.setAttribute("fill", "none");
      svg.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", pathData);
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "2.2");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
      return svg;
    };

    const instances = [];
    const closeAll = (except) => {
      instances.forEach((inst) => {
        if (inst !== except) inst.close(false);
      });
    };

    selects.forEach((select, selectIdx) => {
      if (select.dataset.skSelectReady === "true") return;
      select.dataset.skSelectReady = "true";

      const baseId = select.id || `sk-select-${selectIdx + 1}`;
      const wrap = document.createElement("div");
      wrap.setAttribute("data-sk-select", "");
      wrap.dataset.open = "false";

      select.parentNode.insertBefore(wrap, select);
      wrap.appendChild(select);
      select.setAttribute("data-sk-select-native", "");
      select.tabIndex = -1;
      select.setAttribute("aria-hidden", "true");

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.setAttribute("data-sk-select-trigger", "");
      trigger.setAttribute("role", "combobox");
      trigger.setAttribute("aria-haspopup", "listbox");
      trigger.setAttribute("aria-expanded", "false");
      trigger.disabled = select.disabled;

      const valueEl = document.createElement("span");
      valueEl.setAttribute("data-sk-select-value", "");
      valueEl.id = `${baseId}-value`;

      const capEl = document.createElement("span");
      capEl.setAttribute("data-sk-select-cap", "");
      capEl.setAttribute("aria-hidden", "true");
      capEl.appendChild(makeIcon("M4 6.25L8 10.25L12 6.25"));

      trigger.append(valueEl, capEl);

      const menu = document.createElement("div");
      menu.setAttribute("data-sk-select-menu", "");
      menu.setAttribute("role", "listbox");
      menu.id = `${baseId}-listbox`;
      menu.hidden = true;
      trigger.setAttribute("aria-controls", menu.id);

      const label =
        (select.id && document.querySelector(`label[for="${CSS.escape(select.id)}"]`)) ||
        select.closest("label");
      if (label) {
        if (!label.id) label.id = `${baseId}-label`;
        trigger.setAttribute("aria-labelledby", `${label.id} ${valueEl.id}`);
        menu.setAttribute("aria-labelledby", label.id);
      } else {
        const fallbackLabel = select.getAttribute("aria-label") || "Select option";
        trigger.setAttribute("aria-label", fallbackLabel);
        menu.setAttribute("aria-label", fallbackLabel);
      }

      wrap.append(trigger, menu);

      let optionNodes = [];
      let activeIndex = -1;
      let typeBuffer = "";
      let typeTimer = 0;

      const isEnabledIndex = (idx) =>
        idx >= 0 && idx < optionNodes.length && !select.options[idx].disabled;

      const findEnabledIndex = (start, step) => {
        for (let i = start; i >= 0 && i < optionNodes.length; i += step) {
          if (isEnabledIndex(i)) return i;
        }
        return -1;
      };

      const syncSelected = () => {
        const idx = select.selectedIndex >= 0 ? select.selectedIndex : 0;
        const selectedOpt = select.options[idx];
        valueEl.textContent = selectedOpt ? selectedOpt.textContent : "";
        optionNodes.forEach((node, i) => {
          node.setAttribute("aria-selected", String(i === idx));
        });
      };

      const setActive = (idx) => {
        activeIndex = idx;
        optionNodes.forEach((node, i) => {
          node.classList.toggle("is-active", i === idx);
        });
        if (idx >= 0 && optionNodes[idx]) {
          trigger.setAttribute("aria-activedescendant", optionNodes[idx].id);
          optionNodes[idx].scrollIntoView({ block: "nearest" });
        } else {
          trigger.removeAttribute("aria-activedescendant");
        }
      };

      const buildOptions = () => {
        menu.textContent = "";
        optionNodes = [...select.options].map((opt, i) => {
          const item = document.createElement("div");
          item.setAttribute("data-sk-select-option", "");
          item.setAttribute("role", "option");
          item.id = `${baseId}-opt-${i}`;
          item.dataset.index = String(i);
          item.setAttribute("aria-selected", String(opt.selected));
          if (opt.disabled) item.setAttribute("aria-disabled", "true");

          const text = document.createElement("span");
          text.textContent = opt.textContent;

          const check = document.createElement("span");
          check.setAttribute("data-sk-select-check", "");
          check.setAttribute("aria-hidden", "true");
          check.appendChild(makeIcon("M3.5 8.5L6.5 11.5L12.5 4.75"));

          item.append(text, check);
          item.addEventListener("mouseenter", () => {
            if (!opt.disabled) setActive(i);
          });
          item.addEventListener("click", (event) => {
            event.stopPropagation();
            if (opt.disabled) return;
            choose(i);
          });
          menu.appendChild(item);
          return item;
        });
        syncSelected();
      };

      const open = (initialIndex) => {
        if (select.disabled) return;
        closeAll(api);
        const rect = trigger.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        wrap.dataset.placement = spaceBelow < 220 && spaceAbove > spaceBelow ? "top" : "bottom";

        wrap.dataset.open = "true";
        trigger.setAttribute("aria-expanded", "true");
        menu.hidden = false;

        const fallback = isEnabledIndex(select.selectedIndex)
          ? select.selectedIndex
          : findEnabledIndex(0, 1);
        setActive(isEnabledIndex(initialIndex) ? initialIndex : fallback);
      };

      const close = (restoreFocus = true) => {
        if (wrap.dataset.open !== "true") return;
        wrap.dataset.open = "false";
        trigger.setAttribute("aria-expanded", "false");
        menu.hidden = true;
        setActive(-1);
        if (restoreFocus) trigger.focus();
      };

      const choose = (idx) => {
        if (!isEnabledIndex(idx)) return;
        const changed = select.selectedIndex !== idx;
        select.selectedIndex = idx;
        syncSelected();
        close(true);
        if (changed) {
          select.dispatchEvent(new Event("input", { bubbles: true }));
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
      };

      const handleTypeahead = (char) => {
        clearTimeout(typeTimer);
        typeBuffer += char.toLowerCase();
        typeTimer = setTimeout(() => { typeBuffer = ""; }, 500);

        const isOpen = wrap.dataset.open === "true";
        const start = isOpen ? Math.max(activeIndex, 0) : Math.max(select.selectedIndex, 0);
        const total = optionNodes.length;
        for (let offset = 1; offset <= total; offset += 1) {
          const i = (start + offset) % total;
          if (!isEnabledIndex(i)) continue;
          const text = select.options[i].textContent.trim().toLowerCase();
          if (text.startsWith(typeBuffer)) {
            if (isOpen) {
              setActive(i);
            } else {
              select.selectedIndex = i;
              syncSelected();
              select.dispatchEvent(new Event("input", { bubbles: true }));
              select.dispatchEvent(new Event("change", { bubbles: true }));
            }
            return;
          }
        }
      };

      const api = { wrap, close };
      instances.push(api);
      buildOptions();

      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        if (wrap.dataset.open === "true") {
          close(true);
        } else {
          open(select.selectedIndex);
        }
      });

      trigger.addEventListener("keydown", (event) => {
        const isOpen = wrap.dataset.open === "true";
        const { key } = event;

        if (!isOpen) {
          if (key === "ArrowDown" || key === "Enter" || key === " ") {
            event.preventDefault();
            open(select.selectedIndex);
          } else if (key === "ArrowUp") {
            event.preventDefault();
            open(isEnabledIndex(select.selectedIndex) ? select.selectedIndex : findEnabledIndex(optionNodes.length - 1, -1));
          } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
            handleTypeahead(key);
          }
          return;
        }

        if (key === "ArrowDown") {
          event.preventDefault();
          const next = findEnabledIndex(activeIndex + 1, 1);
          if (next !== -1) setActive(next);
        } else if (key === "ArrowUp") {
          event.preventDefault();
          const prev = findEnabledIndex(activeIndex - 1, -1);
          if (prev !== -1) setActive(prev);
        } else if (key === "Home" || key === "PageUp") {
          event.preventDefault();
          const first = findEnabledIndex(0, 1);
          if (first !== -1) setActive(first);
        } else if (key === "End" || key === "PageDown") {
          event.preventDefault();
          const last = findEnabledIndex(optionNodes.length - 1, -1);
          if (last !== -1) setActive(last);
        } else if (key === "Enter" || key === " ") {
          event.preventDefault();
          if (activeIndex !== -1) choose(activeIndex);
        } else if (key === "Escape") {
          event.preventDefault();
          close(true);
        } else if (key === "Tab") {
          close(false);
        } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          handleTypeahead(key);
        }
      });

      select.addEventListener("focus", () => trigger.focus());
      label?.addEventListener("click", (event) => {
        event.preventDefault();
        trigger.focus();
      });
      select.addEventListener("change", syncSelected);
      select.form?.addEventListener("reset", () => {
        queueMicrotask(syncSelected);
      });
    });

    document.addEventListener("click", (event) => {
      instances.forEach((inst) => {
        if (!inst.wrap.contains(event.target)) inst.close(false);
      });
    });
  }
})();
