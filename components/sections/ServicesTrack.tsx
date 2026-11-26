"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ArrowLink } from "@/components/ui/Button";
import { LineReveal, Reveal } from "@/components/ui/Reveal";

function Heading() {
  return (
    <>
      <p className="eyebrow mb-6">02 — Our Services</p>
      <LineReveal
        className="h2 text-white"
        lines={["Seven ways we put", <span key="b">your brand <em className="accent">in motion.</em></span>]}
      />
      <p className="mt-6 max-w-sm text-white/55">
        Video-led promotion and social content, planned around your brand and made for the
        platforms where your audience spends its time.
      </p>
      <ArrowLink href="/services" className="mt-9">
        All services
      </ArrowLink>
    </>
  );
}

export function ServicesTrack() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <>
      {/* Desktop: pinned horizontal track */}
      <section
        ref={section}
        className="relative hidden bg-ink lg:block"
        style={{ height: `calc(100vh + ${distance}px)` }}
        aria-label="Our services"
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div ref={track} style={{ x }} className="flex items-stretch gap-6 pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] pr-[10vw]">
            <div className="flex w-[400px] shrink-0 flex-col justify-center pr-10">
              <Heading />
            </div>
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} className="h-[30rem] w-[22rem] shrink-0" />
            ))}
          </motion.div>
          <div className="container-x mt-14">
            <div className="relative h-px bg-white/10">
              <motion.div style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-gold" />
            </div>
            <div className="mt-3 flex justify-between text-[0.68rem] font-mono font-medium uppercase tracking-[0.19em] text-white/35">
              <span>01</span>
              <span>07</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile / tablet: stacked */}
      <section className="bg-ink py-24 lg:hidden" aria-label="Our services">
        <div className="container-x">
          <Heading />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 0.08}>
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
