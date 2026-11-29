"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getIntro, markReady, openIntro } from "@/lib/intro";

/**
 * Home opener — "Focus pull → Iris open".
 * A camera viewfinder frames the ANJEERA mark, which starts out of focus and is
 * pulled sharp as the 3D scene actually loads (focus % = real progress).
 * When focus locks, a gold-edged lens iris opens from the centre and reveals
 * the live hero, where the 3D mark assembles at the same moment.
 */

const MARK = "/brand/anjeera-mark.png";
const MIN_MS = 2000;
const FAILSAFE_MS = 7000;
const BLADES = 8;
const LAYERS = 10;

const maskStyle = {
  WebkitMaskImage: `url(${MARK})`,
  maskImage: `url(${MARK})`,
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
} as const;

type Phase = "loading" | "locked" | "opening" | "gone";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Safety open is deferred so React's dev double-mount (unmount → remount) can cancel it.
let pendingOpen: ReturnType<typeof setTimeout> | undefined;

function timecode(ms: number) {
  const totalFrames = Math.floor((ms / 1000) * 24);
  const ff = totalFrames % 24;
  const s = Math.floor(totalFrames / 24);
  const p = (n: number) => String(n).padStart(2, "0");
  return `00:00:${p(s % 60)}:${p(ff)}`;
}

export function Preloader() {
  const reduce = useReducedMotion();
  // Decide once, on mount, whether the opener plays (first load of "/" only).
  // Server always renders the cover so the hero never flashes before hydration.
  const [phase, setPhase] = useState<Phase>(() =>
    typeof window !== "undefined" && getIntro().opened ? "gone" : "loading",
  );

  const markWrap = useRef<HTMLDivElement>(null);
  const focusTxt = useRef<HTMLSpanElement>(null);
  const tcTxt = useRef<HTMLSpanElement>(null);
  const focusBar = useRef<HTMLSpanElement>(null);

  // Iris geometry, driven by motion values (no re-renders).
  const radius = useMotionValue(0);
  const spin = useMotionValue(0);
  const [vp, setVp] = useState({ w: 1600, h: 900 });

  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const aperture = useTransform([radius, spin], ([r, a]: number[]) => {
    const cx = vp.w / 2;
    const cy = vp.h / 2;
    return Array.from({ length: BLADES }, (_, i) => {
      const t = (a * Math.PI) / 180 + (i * 2 * Math.PI) / BLADES;
      return `${cx + r * Math.cos(t)},${cy + r * Math.sin(t)}`;
    }).join(" ");
  });

  // Blade edges: each aperture edge extended far past its corners → classic iris look.
  const bladePath = useTransform([radius, spin], ([r, a]: number[]) => {
    if (r < 1) return "";
    const cx = vp.w / 2;
    const cy = vp.h / 2;
    const L = Math.hypot(vp.w, vp.h);
    let d = "";
    for (let i = 0; i < BLADES; i++) {
      const t1 = (a * Math.PI) / 180 + (i * 2 * Math.PI) / BLADES;
      const t2 = t1 + (2 * Math.PI) / BLADES;
      const x1 = cx + r * Math.cos(t1), y1 = cy + r * Math.sin(t1);
      const x2 = cx + r * Math.cos(t2), y2 = cy + r * Math.sin(t2);
      const dx = (x2 - x1) / (Math.hypot(x2 - x1, y2 - y1) || 1);
      const dy = (y2 - y1) / (Math.hypot(x2 - x1, y2 - y1) || 1);
      d += `M${x1} ${y1}L${x2 + dx * L} ${y2 + dy * L}`;
    }
    return d;
  });

  useEffect(() => {
    if (phase !== "loading") return;
    clearTimeout(pendingOpen);
    let alive = true;
    let raf = 0;
    document.fonts?.ready.then(() => markReady("fonts"));
    document.documentElement.style.overflow = "hidden";

    const start = performance.now();
    const minMs = reduce ? 700 : MIN_MS;
    let shown = 0;

    const tick = (now: number) => {
      if (!alive) return;
      const t = now - start;
      const { ready } = getIntro();
      const steps = Number(ready.fonts) + Number(ready.chunk) + Number(ready.frame);
      const done = (steps === 3 || t > FAILSAFE_MS) && t >= minMs;
      const target = done ? 1 : Math.min(0.92, Math.max((t / minMs) * 0.7, (steps / 3) * 0.92));
      shown += (target - shown) * (done ? 0.16 : 0.07);
      if (done && shown > 0.996) shown = 1;

      // Focus pull: blur and slight over-scale fall away with progress.
      if (markWrap.current && !reduce) {
        const blur = (1 - shown) * 22;
        markWrap.current.style.filter = `blur(${blur.toFixed(2)}px)`;
        markWrap.current.style.transform = `scale(${(1.14 - shown * 0.14).toFixed(4)})`;
      }
      if (focusTxt.current) focusTxt.current.textContent = String(Math.round(shown * 100)).padStart(3, "0");
      if (focusBar.current) focusBar.current.style.transform = `scaleX(${shown})`;
      if (tcTxt.current) tcTxt.current.textContent = timecode(t);

      if (shown === 1) {
        void runExit();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const runExit = async () => {
      setPhase("locked");
      await wait(reduce ? 150 : 650);
      if (!alive) return;
      setPhase("opening");
      // Hand off to the hero now: 3D mark assembles while the iris opens.
      openIntro();
      document.documentElement.style.overflow = "";
      if (reduce) {
        await wait(500);
      } else {
        const R = Math.hypot(window.innerWidth, window.innerHeight) / 2 / Math.cos(Math.PI / BLADES) + 40;
        animate(spin, 70, { duration: 1.5, ease: [0.65, 0, 0.2, 1] });
        await animate(radius, R, { duration: 1.5, ease: [0.65, 0, 0.2, 1] });
      }
      if (alive) setPhase("gone");
    };

    raf = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      // Never leave the site locked/hidden if this unmounts mid-way.
      pendingOpen = setTimeout(() => {
        openIntro();
        document.documentElement.style.overflow = "";
      }, 60);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;

  const locked = phase !== "loading";
  const opening = phase === "opening";
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <div role="status" aria-label="Loading ANJEERA ARTS" className="fixed inset-0 z-[90]">
      {/* Black field with a growing iris hole */}
      <svg className="absolute inset-0 h-full w-full" width={vp.w} height={vp.h} aria-hidden>
        <defs>
          <mask id="iris-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="white" />
            <motion.polygon points={aperture} fill="black" />
          </mask>
          <radialGradient id="pre-glow" cx="50%" cy="48%" r="45%">
            <stop offset="0" stopColor="#D6B779" stopOpacity="0.14" />
            <stop offset="1" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g mask="url(#iris-mask)">
          <motion.rect
            width="100%"
            height="100%"
            fill="#080808"
            initial={false}
            animate={reduce && opening ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          <rect width="100%" height="100%" fill="url(#pre-glow)" />
          <motion.path d={bladePath} stroke="#A9864B" strokeOpacity={0.55} strokeWidth={1} fill="none" />
        </g>
      </svg>

      {/* Viewfinder HUD + mark — fades as the iris starts to open */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: opening ? 0.35 : 0.8, ease }}
      >
        {/* frame corners — tighten when focus locks */}
        <div
          className={`absolute transition-[inset] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
            locked ? "inset-[13%_12%] md:inset-[16%_24%]" : "inset-[6%_5%] md:inset-[9%_8%]"
          }`}
        >
          {(["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"] as const).map(
            (c) => (
              <span
                key={c}
                className={`absolute h-7 w-7 md:h-10 md:w-10 ${c} transition-colors duration-500 ${locked ? "border-gold" : "border-gold-deep/70"}`}
              />
            ),
          )}
        </div>

        {/* centre crosshair */}
        <span className="absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-white/15" />
        <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-white/15" />

        {/* the mark, out of focus → sharp */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div ref={markWrap} style={{ filter: reduce ? undefined : "blur(22px)", transform: "scale(1.14)" }}>
            <div className="[perspective:1300px]">
              <motion.div
                className="relative aspect-[483/292] w-[min(50vw,280px)] [transform-style:preserve-3d]"
                initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -28 }}
                animate={
                  locked && !reduce
                    ? { opacity: 1, rotateY: 0, rotateX: 0, transition: { duration: 0.6, ease } }
                    : reduce
                      ? { opacity: 1 }
                      : { opacity: 1, rotateY: [-28, 12, -8], rotateX: [6, -4, 3], transition: { duration: 3.2, ease: "easeInOut", times: [0, 0.55, 1] } }
                }
              >
                {!reduce &&
                  Array.from({ length: LAYERS }, (_, i) => {
                    const k = (i + 1) / LAYERS;
                    return (
                      <div
                        key={i}
                        aria-hidden
                        className="absolute inset-0"
                        style={{
                          ...maskStyle,
                          transform: `translateZ(${-(i + 1) * 1.4}px)`,
                          background: `rgb(${Math.round(150 - k * 120)},${Math.round(116 - k * 94)},${Math.round(62 - k * 50)})`,
                        }}
                      />
                    );
                  })}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MARK} alt="" draggable={false} className="absolute inset-0 h-full w-full select-none" />
                <div
                  aria-hidden
                  className={`absolute inset-0 mix-blend-screen ${locked ? "preloader-sheen-once" : ""}`}
                  style={maskStyle}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* HUD: top */}
        <div className="absolute inset-x-0 top-5 flex items-center justify-between px-5 text-[0.62rem] font-mono font-medium uppercase tracking-[0.2em] md:top-8 md:px-10 md:text-[0.74rem]">
          <span className="flex items-center gap-2.5 text-white/70">
            <span className={`h-1.5 w-1.5 rounded-full ${locked ? "bg-gold" : "animate-pulse bg-[#c0533a]"}`} />
            {locked ? "Action" : "Rec"}
          </span>
          <span className="text-gold-deep">ANJEERA ARTS</span>
        </div>

        {/* HUD: bottom */}
        <div className="absolute inset-x-0 bottom-5 flex items-end justify-between px-5 md:bottom-8 md:px-10">
          <div className="text-[0.62rem] font-mono font-medium uppercase tracking-[0.2em] text-white/70 md:text-[0.74rem]">
            <span className="block text-gold-deep">Ideas into impact</span>
            <span ref={tcTxt} className="mt-1.5 block font-mono tabular-nums tracking-[0.12em] text-white/75">
              00:00:00:00
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[0.62rem] font-mono font-medium uppercase tracking-[0.2em] text-white/70 md:text-[0.74rem]">
              {locked ? "Focus locked" : "Pulling focus"}
            </span>
            <span className="mt-1 flex items-baseline justify-end gap-1 font-mono font-light tabular-nums text-gold-light">
              <span ref={focusTxt} className="text-2xl tracking-[0.06em] md:text-3xl">000</span>
              <span className="text-xs text-gold-deep">%</span>
            </span>
            <span className="mt-2 block h-px w-28 bg-white/10 md:w-40">
              <span ref={focusBar} className="block h-px origin-left bg-gold" style={{ transform: "scaleX(0)" }} />
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
