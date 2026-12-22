/**
 * js/modules/navigation-scrollmap.js
 * Module 2: Topbar Chapter Drawer, Right-Edge Hanging Handscroll Spine & Act Scroll Choreography
 *
 * Responsibilities:
 * - Toggles `#kc-nav-panel` chapter menu in the top-right control bar
 * - Updates right-edge scrollmap river path (`#kc-river-trace`), flora icon (`#kc-flora-svg`),
 *   and active act waypoint dot (`.kc-scrollmap__node`)
 * - Drives Act 3 SVG constellation circuit draw (`--kc-circuit-p`)
 * - Computes Act 4 Citadel battle zoom, pan, and white flash progress (`actCanopy._kcBattle`)
 */
(() => {
  "use strict";
  const App = window.PythoniaApp;
  if (!App) return;

  const { clamp01, reducedMotion } = App.utils;

  App.registerModule("navigation-scrollmap", {
    init(app) {
      const kcHeader = document.getElementById("kc-header");
      const navBtn = document.querySelector("[data-kc-nav-btn]");
      const navPanel = document.getElementById("kc-nav-panel");
      const audioBtn = document.getElementById("kc-audio-popover-btn");
      const audioPopover = document.getElementById("kc-audio-popover");

      const closeNav = () => {
        if (navBtn && navPanel) {
          navBtn.setAttribute("aria-expanded", "false");
          navPanel.hidden = true;
        }
      };

      const closeAudio = () => {
        if (audioBtn && audioPopover) {
          audioBtn.setAttribute("aria-expanded", "false");
          audioPopover.hidden = true;
        }
      };

      if (navBtn && navPanel) {
        navBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const open = navBtn.getAttribute("aria-expanded") === "true";
          closeAudio();
          navBtn.setAttribute("aria-expanded", String(!open));
          navPanel.hidden = open;
        });
        navPanel.querySelectorAll("a").forEach((link) => {
          link.addEventListener("click", closeNav);
        });
      }

      if (audioBtn && audioPopover) {
        audioBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const open = audioBtn.getAttribute("aria-expanded") === "true";
          closeNav();
          audioBtn.setAttribute("aria-expanded", String(!open));
          audioPopover.hidden = open;
        });
        audioPopover.addEventListener("click", (e) => e.stopPropagation());
      }

      document.addEventListener("click", (e) => {
        if (navPanel && !navPanel.hidden && !navPanel.contains(e.target) && e.target !== navBtn) {
          closeNav();
        }
        if (audioPopover && !audioPopover.hidden && !audioPopover.contains(e.target) && e.target !== audioBtn) {
          closeAudio();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeNav();
          closeAudio();
        }
      });

      /* ---- Scrollmap Spine & Act 4 Scrim Opening & Act 3 Circuit ----------- */
      const riverTrace = document.getElementById("kc-river-trace");
      const floraSvg = document.getElementById("kc-flora-svg");
      const scrollNodes = [...document.querySelectorAll(".kc-scrollmap__node")];
      const actCanopy = document.getElementById("act-canopy");
      const circuitCard = document.querySelector(".kc-circuit-card");

      scrollNodes.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = document.querySelector(btn.getAttribute("data-target"));
          if (target) target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        });
      });

      const actEls = scrollNodes.map((n) => document.querySelector(n.getAttribute("data-target")));

      const syncScrollDecor = () => {
        if (kcHeader) {
          kcHeader.classList.toggle("is-scrolled", window.scrollY > 36);
        }
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const globalP = clamp01(window.scrollY / maxScroll);
        document.documentElement.style.setProperty("--kc-scroll", globalP.toFixed(4));

        if (riverTrace) {
          riverTrace.style.strokeDashoffset = (420 * (1 - globalP)).toFixed(1);
        }
        if (floraSvg) {
          const scale = 0.8 + globalP * 0.45;
          const rot = reducedMotion ? 0 : globalP * 90;
          floraSvg.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
        }

        const midY = window.innerHeight * 0.45;
        let activeIdx = 0;
        actEls.forEach((el, idx) => {
          if (!el) return;
          if (el.getBoundingClientRect().top <= midY) activeIdx = idx;
        });
        scrollNodes.forEach((node, idx) => {
          node.setAttribute("data-active", idx === activeIdx ? "true" : "false");
        });

        /* Act 4 Scrim Opening + Gentle Golden Dawn Bloom for Parallax Banana 3 Citadel */
        if (actCanopy) {
          const rect = actCanopy.getBoundingClientRect();
          const span = Math.max(1, actCanopy.offsetHeight - window.innerHeight);
          const p = clamp01(-rect.top / span);
          let op = 1;
          if (p > 0.72) {
            const t = clamp01((p - 0.72) / (0.90 - 0.72));
            op = 1 - t * 0.42;
          }
          actCanopy.style.setProperty("--kc-canopy-scrim-op", op.toFixed(3));

          let flash = 0;
          if (!reducedMotion) {
            const smooth = (a, b, v) => {
              const t = clamp01((v - a) / (b - a));
              return t * t * (3 - 2 * t);
            };
            if (p >= 0.46 && p < 0.62) {
              flash = smooth(0.46, 0.62, p) * 0.28;
            } else if (p >= 0.62 && p <= 0.86) {
              flash = 0.28 * (1 - smooth(0.62, 0.86, p));
            }
          }
          actCanopy.style.setProperty("--kc-citadel-flash", flash.toFixed(3));
          actCanopy._kcBattle = { p, flash };
        }

        /* Act 3 Self-Drawing SVG Constellation */
        if (circuitCard) {
          const rect = circuitCard.getBoundingClientRect();
          const cp = clamp01((window.innerHeight * 0.9 - rect.top) / (window.innerHeight * 0.55));
          circuitCard.style.setProperty("--kc-circuit-p", reducedMotion ? "1" : cp.toFixed(3));
        }
      };

      window.addEventListener("scroll", () => {
        syncScrollDecor();
        if (app.music && typeof app.music.onScrollChime === "function") app.music.onScrollChime();
      }, { passive: true });
      window.addEventListener("resize", syncScrollDecor, { passive: true });
      syncScrollDecor();


      this.syncScrollDecor = syncScrollDecor;
    }
  });
})();
