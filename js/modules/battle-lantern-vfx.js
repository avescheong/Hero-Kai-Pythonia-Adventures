/**
 * js/modules/battle-lantern-vfx.js
 * Module 3: Act 4 Citadel Atmospheric Transition VFX & Act 5 Sanctuary Lantern Particles
 *
 * Performance optimizations:
 * - Pre-renders tiny 32x32 offscreen radial glow sprites once at init (avoids 34x
 *   createRadialGradient allocations every frame)
 * - Caps canvas DPR at 1.5x to reduce GPU fillrate cost on HiDPI/ultrawide displays
 * - Gates both rAF loops strictly via IntersectionObserver (rootMargin: 200px) and
 *   visibilitychange so zero rAF callbacks or layout reads occur offscreen/hidden
 */
(() => {
  "use strict";
  const App = window.PythoniaApp;
  if (!App) return;

  const { clamp01, reducedMotion } = App.utils;

  const createGlowSprite = (rgbStr) => {
    const size = 32;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const gctx = c.getContext("2d");
    if (!gctx) return c;
    const half = size / 2;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(${rgbStr}, 1)`);
    grad.addColorStop(0.28, `rgba(${rgbStr}, 0.72)`);
    grad.addColorStop(0.62, `rgba(${rgbStr}, 0.18)`);
    grad.addColorStop(1, `rgba(${rgbStr}, 0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  };

  const observeVisibility = (el, onChange) => {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => onChange(entry.isIntersecting));
      }, { rootMargin: "200px 0px" });
      io.observe(el);
    } else {
      onChange(true);
    }
  };

  App.registerModule("battle-lantern-vfx", {
    init() {
      const actCanopy = document.getElementById("act-canopy");
      const actFinale = document.getElementById("act-finale");

      const smooth = (a, b, v) => {
        const t = clamp01((v - a) / (b - a));
        return t * t * (3 - 2 * t);
      };

      const sprites = reducedMotion
        ? null
        : {
            violet: createGlowSprite("182, 148, 255"),
            emerald: createGlowSprite("140, 240, 189"),
            gold: createGlowSprite("255, 224, 142"),
            cream: createGlowSprite("255, 244, 208")
          };

      const initCitadelAtmosphere = (canvas) => {
        if (reducedMotion || !canvas || !actCanopy || !sprites) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const particles = Array.from({ length: 34 }, (_, i) => ({
          x: ((i * 37.3) % 100) / 100,
          y: ((i * 61.7) % 100) / 100,
          size: 1.5 + (i % 4) * 0.95,
          vx: ((i % 7) - 3) * 0.0022,
          vy: 0.022 + (i % 5) * 0.009,
          sway: 0.008 + (i % 3) * 0.006,
          phase: (i * 0.73) % (Math.PI * 2),
          kind: i % 3
        }));

        let visible = false;
        let rafId = 0;

        const render = (now) => {
          rafId = 0;
          if (!visible || document.hidden) return;

          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          const w = canvas.clientWidth;
          const h = canvas.clientHeight;
          if (w > 0 && h > 0) {
            const targetW = Math.round(w * dpr);
            const targetH = Math.round(h * dpr);
            if (canvas.width !== targetW || canvas.height !== targetH) {
              canvas.width = targetW;
              canvas.height = targetH;
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);

            const battle = actCanopy._kcBattle || { p: 0 };
            const dawnMix = smooth(0.32, 0.68, battle.p);
            const timeS = now * 0.001;

            ctx.save();
            ctx.globalCompositeOperation = "lighter";

            /* Soft atmospheric radial dawn bloom over the right citadel horizon */
            const bloomSprite = dawnMix < 0.5 ? sprites.violet : sprites.gold;
            const bloomA = 0.14 + dawnMix * 0.18;
            const gx = w * (0.68 - dawnMix * 0.06);
            const gy = h * (0.44 + dawnMix * 0.04);
            const gr = Math.max(w, h) * (0.34 + dawnMix * 0.16);
            ctx.globalAlpha = bloomA;
            ctx.drawImage(bloomSprite, gx - gr, gy - gr, gr * 2, gr * 2);

            /* Pre-rendered arcane violet/emerald sparks → warm-gold/emerald dawn spores */
            particles.forEach((pt, idx) => {
              const px = ((pt.x + timeS * pt.vx + Math.sin(timeS * 0.65 + pt.phase) * pt.sway + 4) % 1) * w;
              const py = ((pt.y - timeS * pt.vy + 10) % 1) * h;
              const twinkle = 0.52 + 0.48 * Math.sin(timeS * 1.45 + pt.phase);
              const alpha = twinkle * (0.38 + dawnMix * 0.28);
              const sprite = dawnMix < 0.45
                ? (pt.kind === 0 ? sprites.violet : sprites.emerald)
                : (pt.kind === 0 ? sprites.gold : (idx % 2 === 0 ? sprites.emerald : sprites.cream));
              const glowR = pt.size * (dawnMix >= 0.45 ? 3.2 : 2.6);
              ctx.globalAlpha = Math.min(1, alpha);
              ctx.drawImage(sprite, px - glowR, py - glowR, glowR * 2, glowR * 2);
            });

            ctx.restore();
          }
          rafId = window.requestAnimationFrame(render);
        };

        const syncLoop = () => {
          if (visible && !document.hidden) {
            if (!rafId) rafId = window.requestAnimationFrame(render);
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        };

        observeVisibility(actCanopy, (isVis) => {
          visible = isVis;
          syncLoop();
        });
        document.addEventListener("visibilitychange", syncLoop);
      };

      const initSanctuaryLanterns = (canvas) => {
        if (reducedMotion || !canvas || !actFinale || !sprites) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dots = Array.from({ length: 24 }, (_, i) => ({
          x: Math.random(),
          y: Math.random(),
          r: 1.2 + Math.random() * 2.1,
          drift: (Math.random() - 0.5) * 0.00045,
          speedY: 0.00032 + Math.random() * 0.00032,
          phase: Math.random() * Math.PI * 2,
          warm: i % 3 === 0
        }));

        let visible = false;
        let rafId = 0;

        const tick = () => {
          rafId = 0;
          if (!visible || document.hidden) return;

          const dpr = Math.min(1.5, window.devicePixelRatio || 1);
          const w = Math.max(1, canvas.clientWidth);
          const h = Math.max(1, canvas.clientHeight);
          const targetW = Math.round(w * dpr);
          const targetH = Math.round(h * dpr);
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          dots.forEach((d) => {
            d.y -= d.speedY;
            d.x += d.drift;
            d.phase += 0.022;
            if (d.y < -0.05) d.y = 1.05;
            if (d.x < -0.05) d.x = 1.05;
            if (d.x > 1.05) d.x = -0.05;
            const a = Math.max(0.10, 0.34 + 0.36 * Math.sin(d.phase));
            const px = d.x * w;
            const py = d.y * h;
            const size = d.r * 2.6;
            ctx.globalAlpha = a;
            ctx.drawImage(d.warm ? sprites.gold : sprites.emerald, px - size, py - size, size * 2, size * 2);
          });
          ctx.globalAlpha = 1;

          rafId = window.requestAnimationFrame(tick);
        };

        const syncLoop = () => {
          if (visible && !document.hidden) {
            if (!rafId) rafId = window.requestAnimationFrame(tick);
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        };

        observeVisibility(actFinale, (isVis) => {
          visible = isVis;
          syncLoop();
        });
        document.addEventListener("visibilitychange", syncLoop);
      };

      initCitadelAtmosphere(document.getElementById("kc-dawn-canvas"));
      initSanctuaryLanterns(document.getElementById("kc-lantern-canvas"));
    }
  });
})();
