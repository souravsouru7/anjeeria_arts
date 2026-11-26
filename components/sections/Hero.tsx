"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { LineReveal } from "@/components/ui/Reveal";
import { Preloader } from "@/components/ui/Preloader";
import { markReady, useIntro } from "@/lib/intro";

const HeroScene = dynamic(
  () =>
    import("@/components/three/HeroScene").then((m) => {
      markReady("chunk");
      return m;
    }),
  { ssr: false },
);

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { opened } = useIntro();
  const [inView, setInView] = useState(true);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show3D = webgl && !reduce;

  // No 3D to wait for: let the opener finish on time alone.
  useEffect(() => {
    if (webgl === false || reduce) {
      markReady("chunk");
      markReady("frame");
    }
  }, [webgl, reduce]);

  // Entrance helper: hidden until the opener hands off, then plays with `delay` (s) after.
  const enter = (delay: number, from: Record<string, number> = { opacity: 0, y: 16 }) => ({
    initial: from,
    animate: opened ? { opacity: 1, x: 0, y: 0 } : from,
    transition: { duration: 1, ease, delay: opened ? delay : 0 },
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink pb-16 pt-32 md:items-center md:pb-0"
    >
      {/* warm light pooling behind the mark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(42% 52% at 68% 46%, rgba(214,183,121,0.12), transparent 70%), radial-gradient(80% 60% at 50% 120%, rgba(169,134,75,0.10), transparent 70%)",
        }}
      />

      <motion.div aria-hidden className="absolute inset-0" style={{ opacity: canvasOpacity }}>
        {show3D ? (
          <motion.div
            className="h-full w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.1 }}
          >
            <HeroScene scroll={scrollYProgress} active={inView} started={opened} />
          </motion.div>
        ) : webgl === false || reduce ? (
          <div className="absolute inset-0 flex items-start justify-center pt-32 lg:items-center lg:justify-end lg:pr-[8%] lg:pt-0">
            <Image
              src="/brand/anjeera-mark.png"
              alt=""
              width={483}
              height={292}
              className="w-[70vw] max-w-[520px] opacity-90"
              priority
            />
          </div>
        ) : null}
      </motion.div>

      {/* vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(8,8,8,0.85) 100%)" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="container-x relative z-10">
        <motion.p className="eyebrow mb-8 flex items-center gap-4" {...enter(0.35, { opacity: 0, x: -12 })}>
          <span className="h-px w-10 bg-gold-deep" />
          ANJEERA ARTS / Creative Digital Agency
        </motion.p>

        <LineReveal
          as="h1"
          animateOnMount
          play={opened}
          delay={0.45}
          className="h1 text-white md:text-[clamp(4.5rem,9vw,7.5rem)]"
          lines={["Ideas into", <em key="i" className="accent pl-[0.08em]">Impact.</em>]}
        />

        <motion.p className="mt-8 max-w-md text-lg font-light leading-relaxed text-white/70" {...enter(0.85)}>
          Creative videos and digital promotions that help brands stand out.
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap gap-4" {...enter(1.05)}>
          <Button href="/services">Explore Our Services</Button>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        {...enter(1.6, { opacity: 0 })}
      >
        <span className="text-[0.65rem] font-mono font-medium uppercase tracking-[0.15em] text-white/40">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/10">
          <span className="scrollcue absolute inset-0 bg-gold" />
        </span>
      </motion.div>

      <motion.div
        className="absolute bottom-9 right-10 hidden text-right text-[0.7rem] font-mono font-medium uppercase tracking-[0.17em] text-white/35 lg:block"
        {...enter(1.7, { opacity: 0 })}
      >
        Video Production · Digital Promotion
        <br />
        Hyderabad, India
      </motion.div>
      <Preloader />
    </section>
  );
}
