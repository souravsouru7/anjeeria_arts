"use client";

import Image from "next/image";
import { motion, useAnimationFrame, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Preloader } from "@/components/ui/Preloader";
import { markReady, useIntro } from "@/lib/intro";

const ease = [0.16, 1, 0.3, 1] as const;

/** Warm white and brown, alternating, like the reference. */
const slides = [
  { lines: ["Ideas into", "Impact."], bg: "#f7f5f0", fg: "#080808", accent: "#a9864b", onBrown: false },
  { lines: ["Stories", "that sell."], bg: "#a9864b", fg: "#f7f5f0", accent: "#080808", onBrown: true },
  { lines: ["Brands in", "motion."], bg: "#f7f5f0", fg: "#080808", accent: "#a9864b", onBrown: false },
  { lines: ["Stop the", "scroll."], bg: "#a9864b", fg: "#f7f5f0", accent: "#080808", onBrown: true },
] as const;

const PERIOD = 6; // seconds for a full swing (right → left → right); each half-swing wipes in one slide
const START_DELAY = 1.2; // seconds after the intro before the first swing
const PIVOT_Y = 40; // rope hangs from inside the floating nav pill
const EMPTY = "polygon(0px 0px, 0px 0px, 0px 0px)";
const DEG = Math.PI / 180;

/**
 * Pendulum hero: a logo on a rope swings across the screen and the rope line is the wipe edge.
 * Each half-swing reveals the next slide on the side the rope is moving away from.
 * At each end of the swing a small wedge above the rope still shows the slide before; slide
 * colours alternate (white / brown / white / brown), so that wedge already has the right colour,
 * and the swing is wide enough that the wedge never touches any text. No flash at the turn.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { opened } = useIntro();
  const [step, setStep] = useState(0); // half-swing count; bottom slide = step % N
  const rendered = useRef(0);
  const nextLayer = useRef<HTMLDivElement>(null);
  const rope = useRef<HTMLDivElement>(null);
  const geo = useRef({ w: 1440, h: 900, px: 792, amp: 60 * DEG, len: 600 });
  const theta = useRef(0);
  const visible = useRef(true);
  const clock = useRef(-START_DELAY);

  const clipFor = (n: number, th: number) => {
    const { w, h, px } = geo.current;
    const tan = Math.tan(th);
    const xt = px - PIVOT_Y * tan; // rope line at the top edge
    const xb = px + (h - PIVOT_Y) * tan; // ...and at the bottom edge
    const pad = w * 6;
    return n % 2 === 0
      ? `polygon(${xt}px 0px, ${w + pad}px 0px, ${w + pad}px ${h}px, ${xb}px ${h}px)` // swinging left: reveal right
      : `polygon(${-pad}px 0px, ${xt}px 0px, ${xb}px ${h}px, ${-pad}px ${h}px)`; // swinging right: reveal left
  };

  useEffect(() => {
    markReady("chunk");
    markReady("frame");
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const px = w * (w < 640 ? 0.5 : 0.55);
      const box = el.getBoundingClientRect();
      // Swing wide enough that the wedge left above the rope at each end clears all the text.
      let need = 30 * DEG;
      el.querySelectorAll<HTMLElement>("[data-clear]").forEach((t) => {
        const r = t.getBoundingClientRect();
        if (!r.width) return;
        const y = r.top - box.top - PIVOT_Y - 14;
        const half = r.width * 0.53;
        const cx = r.left - box.left + r.width / 2;
        const dx = Math.max(px - (cx - half), cx + half - px);
        if (y > 0) need = Math.max(need, Math.atan2(dx, y) + 3 * DEG);
      });
      const amp = Math.min(need, 74 * DEG);
      // Long rope like the reference, but the logo stays on screen at the ends of the swing.
      // Keep the whole logo tile comfortably inside the viewport at the ends of the swing.
      const tile = w < 640 ? 54 : w < 1024 ? 68 : 76;
      const safe = w < 640 ? 50 : 96;
      const reach = Math.min(px, w - px) - safe - tile * 0.75;
      const len = Math.max(120, Math.min(h * (w < 640 ? 0.5 : 0.66), reach / Math.sin(amp)));
      geo.current = { w, h, px, amp, len };
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // New incoming layer: start exactly where the rope is now (the small wedge), never empty or full.
  useLayoutEffect(() => {
    rendered.current = step;
    if (nextLayer.current) nextLayer.current.style.clipPath = reduce ? EMPTY : clipFor(step, theta.current);
  }, [step, reduce]);

  const running = opened && !reduce;

  useAnimationFrame((_, delta) => {
    const { amp, len } = geo.current;
    if (rope.current) rope.current.style.setProperty("--rope", `${len}px`);

    if (reduce) {
      theta.current = 0; // reduced motion: hang still, first slide only
      if (rope.current) rope.current.style.transform = "rotate(0deg)";
      return;
    }

    if (running && visible.current && !document.hidden) clock.current += Math.min(delta, 64) / 1000;
    const t = Math.max(0, clock.current);
    const th = amp * Math.cos((2 * Math.PI * t) / PERIOD); // + = logo to the right
    theta.current = th;
    const n = Math.floor(t / (PERIOD / 2));

    if (rope.current) rope.current.style.transform = `rotate(${-th / DEG}deg)`;

    if (n !== rendered.current) {
      if (n !== step) setStep(n); // swap layers at the turn; the layout effect sets the new clip
      return;
    }
    if (nextLayer.current) nextLayer.current.style.clipPath = clipFor(n, th);
  });

  const base = step % slides.length;
  const next = (step + 1) % slides.length;

  return (
    <section ref={ref} aria-label="Introduction" className="relative min-h-[100svh] overflow-hidden bg-ink">
      <h1 className="sr-only">
        ANJEERA ARTS: Ideas into Impact. Creative video production and digital promotion agency in Hyderabad.
      </h1>

      <Slide key={base} i={base} intro={step === 0} opened={opened} />
      <Slide key={next} i={next} layerRef={nextLayer} hidden />

      {/* The pendulum: rope from top centre, logo tile at the end */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 z-30 sm:left-[55%]"
        initial={{ opacity: 0, y: -40 }}
        animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: -40 }}
        transition={{ duration: 1.2, ease, delay: opened ? 0.3 : 0 }}
      >
        <div ref={rope} className="absolute left-0 top-0 flex -translate-x-1/2 flex-col items-center" style={{ transformOrigin: "50% 0%", ["--rope" as string]: "50svh" }}>
          <span className="block w-[2px] bg-ink/85" style={{ height: "var(--rope)" }} />
          <span className="-mt-0.5 flex h-[54px] w-[54px] items-center justify-center rounded-[14px] bg-ink-2 shadow-[0_22px_40px_-14px_rgba(0,0,0,0.55)] sm:h-[68px] sm:w-[68px] sm:rounded-[16px] lg:h-[76px] lg:w-[76px] lg:rounded-[18px]">
            <Image src="/brand/anjeera-mark.png" alt="" width={483} height={292} priority sizes="80px" className="h-auto w-[72%]" />
          </span>
        </div>
      </motion.div>

      <Preloader />
    </section>
  );
}

function Slide({
  i,
  intro = false,
  opened = true,
  hidden = false,
  layerRef,
}: {
  i: number;
  intro?: boolean;
  opened?: boolean;
  hidden?: boolean;
  layerRef?: React.Ref<HTMLDivElement>;
}) {
  const s = slides[i];
  // Only the very first slide plays an entrance after the intro opener.
  const enter = (delay: number) =>
    intro
      ? {
          initial: { opacity: 0, y: 16 },
          animate: opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
          transition: { duration: 0.9, ease, delay: opened ? delay : 0 },
        }
      : {};

  return (
    <div
      ref={layerRef}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={`flex min-h-[100svh] flex-col ${hidden ? "absolute inset-0 z-20" : "relative z-10"}`}
      style={{ backgroundColor: s.bg, color: s.fg, clipPath: hidden ? EMPTY : undefined }}
    >
      <div className="container-x flex flex-1 flex-col items-center justify-center pb-24 pt-32 text-center sm:pt-36 md:pb-28 md:pt-40">
        <motion.p
          data-clear
          className="mb-7 hidden font-mono text-[0.74rem] font-medium uppercase tracking-[0.24em] opacity-70 sm:block md:mb-9 md:text-[0.78rem]"
          {...enter(0.3)}
        >
          ANJEERA ARTS · Creative Digital Agency
        </motion.p>

        <p aria-hidden className="hero-type uppercase">
          {s.lines.map((line, k) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                data-clear
                className="inline-block"
                style={{ color: k === 1 ? s.accent : undefined }}
                {...(intro
                  ? {
                      initial: { y: "108%" },
                      animate: { y: opened ? "0%" : "108%" },
                      transition: { duration: 0.9, ease, delay: opened ? 0.4 + k * 0.08 : 0 },
                    }
                  : {})}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </p>

        <motion.p className="mt-7 max-w-[34ch] text-base font-light leading-relaxed opacity-75 md:mt-10 md:text-lg" {...enter(0.75)}>
          Creative videos and digital promotions that help brands stand out.
        </motion.p>

        <motion.div
          className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:justify-center sm:gap-4 md:mt-9"
          {...enter(0.95)}
        >
          <Button href="/services" variant="dark" magnetic={false}>
            Explore Our Services
          </Button>
          <Button href="/contact" variant={s.onBrown ? "outlineLight" : "outlineDark"} magnetic={false}>
            Contact Us
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="container-x absolute inset-x-0 bottom-0 flex items-center pb-6 font-mono text-[0.78rem] font-medium uppercase tracking-[0.18em] md:pb-8 md:text-[0.74rem]"
        {...enter(1.2)}
      >
        <span className="flex items-center gap-3 opacity-60">
          <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
          <span className="flex gap-1.5">
            {slides.map((_, k) => (
              <span key={k} className="block h-px w-5" style={{ backgroundColor: "currentColor", opacity: k === i ? 1 : 0.3 }} />
            ))}
          </span>
          <span className="tabular-nums">{String(slides.length).padStart(2, "0")}</span>
        </span>
      </motion.div>
    </div>
  );
}
