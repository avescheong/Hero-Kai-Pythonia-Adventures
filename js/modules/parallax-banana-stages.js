/**
 * js/modules/parallax-banana-stages.js
 * Module: Parallax Banana 3 Dual-Aspect Stages & Ambient Briefing Video Controller
 *
 * Responsibilities:
 * - Drives smooth 2.5D pointer-tilt parallax (--pb-mx, --pb-my) and warm spotlight
 *   (--pb-spot-x, --pb-spot-y, --pb-spot-o) on [data-pb-stage] sections via LERP.
 * - Pauses rAF automatically when stages are offscreen, tab is hidden, pointer is
 *   coarse (touch), or prefers-reduced-motion is active.
 * - Manages the softly veiled looping ambient forest video (#kc-rail-ambient-video)
 *   behind #act-rail, automatically pausing it when offscreen, tab hidden,
 *   reduced motion, or while the inline/cinema Story Trailer plays.
 */
(() => {
  "use strict";
  const App = window.PythoniaApp;
  if (!App) return;

  const { reducedMotion } = App.utils;

  App.registerModule("parallax-banana-stages", {
    init() {
      const finePointerMQ = window.matchMedia("(hover: hover) and (pointer: fine)");

      /* ---- 1. Parallax Banana 3 GPU Decode Pre-Warmer & Pointer Engine --- */
      const stageSections = [...document.querySelectorAll("[data-pb-stage]")];
      const warmedSections = new WeakSet();

      const warmStageImages = (section) => {
        if (!section || warmedSections.has(section)) return;
        warmedSections.add(section);
        section.querySelectorAll(".kc-pb-plane img").forEach((img) => {
          const decodeImg = () => {
            if (typeof img.decode === "function") img.decode().catch(() => {});
          };
          if (img.complete) decodeImg();
          else img.addEventListener("load", decodeImg, { once: true });
        });
      };

      if (stageSections.length) {
        if ("IntersectionObserver" in window) {
          const warmIO = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              warmStageImages(entry.target);
              warmIO.unobserve(entry.target);
            });
          }, { rootMargin: "1200px 0px" });
          stageSections.forEach((sec) => warmIO.observe(sec));
        }

        const scheduleIdleWarmup = () => {
          const run = () => stageSections.forEach(warmStageImages);
          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(run, { timeout: 2500 });
          } else {
            window.setTimeout(run, 900);
          }
        };
        if (document.readyState === "complete") scheduleIdleWarmup();
        else window.addEventListener("load", scheduleIdleWarmup, { once: true });
      }

      const stageStates = stageSections
        .map((section) => {
          const frame = section.querySelector(".kc-pb-frame");
          if (!frame) return null;
          return {
            section,
            frame,
            visible: false,
            active: false,
            tx: 0,
            ty: 0,
            cx: 0,
            cy: 0,
            sx: 50,
            sy: 50,
            tsx: 50,
            tsy: 50,
            so: 0,
            tso: 0
          };
        })
        .filter(Boolean);

      let rafId = 0;

      const applyState = (st) => {
        st.frame.style.setProperty("--pb-mx", st.cx.toFixed(4));
        st.frame.style.setProperty("--pb-my", st.cy.toFixed(4));
        st.frame.style.setProperty("--pb-spot-x", st.sx.toFixed(2) + "%");
        st.frame.style.setProperty("--pb-spot-y", st.sy.toFixed(2) + "%");
        st.frame.style.setProperty("--pb-spot-o", st.so.toFixed(3));
      };

      const stepLerp = () => {
        rafId = 0;
        if (document.hidden || reducedMotion || !finePointerMQ.matches) return;

        let needsMore = false;
        const ease = 0.085;

        stageStates.forEach((st) => {
          if (!st.visible) return;
          const dx = st.tx - st.cx;
          const dy = st.ty - st.cy;
          const dsx = st.tsx - st.sx;
          const dsy = st.tsy - st.sy;
          const dso = st.tso - st.so;

          st.cx += dx * ease;
          st.cy += dy * ease;
          st.sx += dsx * 0.14;
          st.sy += dsy * 0.14;
          st.so += dso * 0.1;

          if (Math.abs(dx) < 0.001) st.cx = st.tx;
          if (Math.abs(dy) < 0.001) st.cy = st.ty;
          if (Math.abs(dsx) < 0.05) st.sx = st.tsx;
          if (Math.abs(dsy) < 0.05) st.sy = st.tsy;
          if (Math.abs(dso) < 0.004) st.so = st.tso;

          applyState(st);

          if (
            st.cx !== st.tx ||
            st.cy !== st.ty ||
            st.sx !== st.tsx ||
            st.sy !== st.tsy ||
            st.so !== st.tso
          ) {
            needsMore = true;
          }
        });

        if (needsMore) {
          rafId = window.requestAnimationFrame(stepLerp);
        }
      };

      const requestTick = () => {
        if (rafId || document.hidden || reducedMotion || !finePointerMQ.matches) return;
        rafId = window.requestAnimationFrame(stepLerp);
      };

      const resetStage = (st) => {
        st.tx = 0;
        st.ty = 0;
        st.tso = 0;
        st.active = false;
        requestTick();
      };

      if (stageStates.length && !reducedMotion && finePointerMQ.matches) {
        stageStates.forEach((st) => {
          applyState(st);

          st.section.addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse" && !finePointerMQ.matches) return;
            const rect = st.section.getBoundingClientRect();
            const stageRect = st.frame.getBoundingClientRect();
            if (!stageRect.width || !stageRect.height) return;
            const nx = Math.max(0, Math.min(1, (e.clientX - stageRect.left) / stageRect.width));
            const ny = Math.max(0, Math.min(1, (e.clientY - stageRect.top) / stageRect.height));
            st.tx = (nx - 0.5) * 2;
            st.ty = (ny - 0.5) * 2;
            st.tsx = nx * 100;
            st.tsy = ny * 100;
            st.tso = 1;
            st.active = true;
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
              st.visible = true;
              requestTick();
            }
          }, { passive: true });

          st.section.addEventListener("pointerleave", () => resetStage(st), { passive: true });
        });

        if ("IntersectionObserver" in window) {
          const stageIO = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              const st = stageStates.find((item) => item.section === entry.target);
              if (!st) return;
              st.visible = entry.isIntersecting;
              if (!st.visible) resetStage(st);
            });
          }, { rootMargin: "120px 0px" });
          stageStates.forEach((st) => stageIO.observe(st.section));
        } else {
          stageStates.forEach((st) => { st.visible = true; });
        }
      }

      /* ---- 2. Ambient Forest Video Controller (#act-rail) ---------------- */
      const railSection = document.getElementById("act-rail");
      const ambientVideo = document.getElementById("kc-rail-ambient-video");
      const inlineVideo = document.getElementById("kc-briefing-video");
      const cinemaVideo = document.getElementById("kc-cinema-video");
      const cinemaModal = document.getElementById("kc-cinema-modal");

      let railVisible = false;

      const isTrailerPlaying = () => {
        const inlineActive = inlineVideo && !inlineVideo.paused && !inlineVideo.ended;
        const cinemaActive = cinemaVideo && !cinemaVideo.paused && !cinemaVideo.ended;
        const modalOpen = cinemaModal && !cinemaModal.hidden;
        return Boolean(inlineActive || cinemaActive || modalOpen);
      };

      const syncAmbientPlayback = () => {
        if (!ambientVideo) return;
        const shouldPlay =
          railVisible &&
          !document.hidden &&
          !reducedMotion &&
          !isTrailerPlaying();

        if (shouldPlay) {
          if (ambientVideo.paused) {
            const p = ambientVideo.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
        } else if (!ambientVideo.paused) {
          ambientVideo.pause();
        }
      };

      if (railSection && ambientVideo) {
        ambientVideo.muted = true;
        ambientVideo.defaultMuted = true;

        if ("IntersectionObserver" in window) {
          const ambientIO = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              railVisible = entry.isIntersecting;
              syncAmbientPlayback();
            });
          }, { rootMargin: "160px 0px" });
          ambientIO.observe(railSection);
        } else {
          railVisible = true;
          syncAmbientPlayback();
        }

        [inlineVideo, cinemaVideo].forEach((vid) => {
          if (!vid) return;
          ["play", "pause", "ended"].forEach((evt) => {
            vid.addEventListener(evt, syncAmbientPlayback);
          });
        });

        if (cinemaModal && "MutationObserver" in window) {
          const mo = new MutationObserver(syncAmbientPlayback);
          mo.observe(cinemaModal, { attributes: true, attributeFilter: ["hidden"] });
        }
      }

      document.addEventListener("visibilitychange", () => {
        if (document.hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        syncAmbientPlayback();
        if (!document.hidden) requestTick();
      });

      this.syncAmbientPlayback = syncAmbientPlayback;
    }
  });
})();
