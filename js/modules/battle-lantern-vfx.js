/**
 * js/modules/battle-lantern-vfx.js
 * Module 3: Act 4 Citadel Atmospheric Transition VFX & Act 5 Sanctuary Lantern Particles
 *
 * Responsibilities:
 * - Renders Act 4 (`#kc-dawn-canvas`) serene Parallax Banana 3 atmospheric particles:
 *   - Obsidian phase (p < 0.45): arcane violet & emerald sparks drifting across the citadel
 *   - Dawn transition (p >= 0.45): blooms into warm-gold & emerald dawn spores with soft radial glow
 * - Renders Act 5 (`#kc-lantern-canvas`) floating emerald & warm-gold sanctuary motes
 * - Pauses rendering work automatically when offscreen, tab hidden, or prefers-reduced-motion
 */
(() => {
  "use strict";
  const App = window.PythoniaApp;
  if (!App) return;

  const { clamp01, reducedMotion } = App.utils;

  App.registerModule("battle-lantern-vfx", {
    init() {
      const actCanopy = document.getElementById("act-canopy");
      const actFinale = document.getElementById("act-finale");

      const smooth = (a, b, v) => {
        const t = clamp01((v - a) / (b - a));
        return t * t * (3 - 2 * t);
      };

      const initCitadelAtmosphere = (canvas) => {
        if (reducedMotion || !canvas || !actCanopy) return;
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

        const render = (now) => {
          if (document.hidden) {
            window.requestAnimationFrame(render);
            return;
          }
          const rect = actCanopy.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            if (w > 0 && h > 0) {
              if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
                canvas.width = Math.round(w * dpr);
                canvas.height = Math.round(h * dpr);
              }
              ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              ctx.clearRect(0, 0, w, h);

              const span = Math.max(1, actCanopy.offsetHeight - window.innerHeight);
              const battle = actCanopy._kcBattle || { p: clamp01(-rect.top / span) };
              const p = battle.p;
              const dawnMix = smooth(0.32, 0.68, p);
              const timeS = now * 0.001;

              ctx.save();
              ctx.globalCompositeOperation = "lighter";

              /* Soft atmospheric radial dawn bloom over the right citadel horizon */
              const bloomA = 0.08 + dawnMix * 0.16;
              const gx = w * (0.68 - dawnMix * 0.06);
              const gy = h * (0.44 + dawnMix * 0.04);
              const gr = Math.max(w, h) * (0.34 + dawnMix * 0.16);
              const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
              if (dawnMix < 0.5) {
                grad.addColorStop(0, `rgba(140, 240, 189, ${(bloomA * 0.65).toFixed(3)})`);
                grad.addColorStop(0.5, `rgba(138, 108, 224, ${(bloomA * 0.48).toFixed(3)})`);
                grad.addColorStop(1, "rgba(20, 16, 40, 0)");
              } else {
                grad.addColorStop(0, `rgba(255, 226, 156, ${(bloomA * 0.92).toFixed(3)})`);
                grad.addColorStop(0.45, `rgba(140, 240, 189, ${(bloomA * 0.45).toFixed(3)})`);
                grad.addColorStop(1, "rgba(255, 210, 133, 0)");
              }
              ctx.fillStyle = grad;
              ctx.fillRect(0, 0, w, h);

              /* Drifting arcane violet/emerald sparks → warm-gold/emerald dawn spores */
              particles.forEach((pt, idx) => {
                const px = ((pt.x + timeS * pt.vx + Math.sin(timeS * 0.65 + pt.phase) * pt.sway + 4) % 1) * w;
                const py = ((pt.y - timeS * pt.vy + 10) % 1) * h;
                const twinkle = 0.52 + 0.48 * Math.sin(timeS * 1.45 + pt.phase);
                const alpha = twinkle * (0.38 + dawnMix * 0.28);

                let color;
                if (dawnMix < 0.45) {
                  color = pt.kind === 0
                    ? `rgba(182, 148, 255, ${alpha.toFixed(3)})`
                    : `rgba(128, 242, 196, ${(alpha * 0.92).toFixed(3)})`;
                } else {
                  color = pt.kind === 0
                    ? `rgba(255, 224, 142, ${(alpha * 1.05).toFixed(3)})`
                    : idx % 2 === 0
                      ? `rgba(148, 245, 198, ${(alpha * 0.88).toFixed(3)})`
                      : `rgba(255, 244, 208, ${(alpha * 0.8).toFixed(3)})`;
                }

                const glowR = pt.size * (dawnMix >= 0.45 ? 3.2 : 2.6);
                const g = ctx.createRadialGradient(px, py, 0, px, py, glowR);
                g.addColorStop(0, color);
                g.addColorStop(1, "rgba(0, 0, 0, 0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(px, py, glowR, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(px, py, pt.size * 0.58, 0, Math.PI * 2);
                ctx.fill();
              });

              ctx.restore();
            }
          }
          window.requestAnimationFrame(render);
        };
        window.requestAnimationFrame(render);
      };

      const initSanctuaryLanterns = (canvas) => {
        if (reducedMotion || !canvas || !actFinale) return;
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

        const tick = () => {
          if (!document.hidden) {
            const rect = actFinale.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
              const dpr = Math.min(2, window.devicePixelRatio || 1);
              const w = Math.max(1, canvas.clientWidth);
              const h = Math.max(1, canvas.clientHeight);
              if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
                canvas.width = Math.round(w * dpr);
                canvas.height = Math.round(h * dpr);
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
                const rgb = d.warm ? "255, 222, 146" : "140, 240, 189";
                const px = d.x * w;
                const py = d.y * h;
                ctx.beginPath();
                ctx.arc(px, py, d.r * 2.2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${(a * 0.24).toFixed(3)})`;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(px, py, d.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
                ctx.fill();
              });
            }
          }
          window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
      };

      initCitadelAtmosphere(document.getElementById("kc-dawn-canvas"));
      initSanctuaryLanterns(document.getElementById("kc-lantern-canvas"));
    }
  });
})();
