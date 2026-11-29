"use client";

import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ServiceIcon } from "./icons";
import type { services } from "@/lib/site";

type Service = (typeof services)[number];

export function ServiceCard({
  service,
  index,
  className = "",
  large = false,
}: {
  service: Service;
  index: number;
  className?: string;
  large?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });
  const background = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(214,183,121,0.14), transparent 60%)`,
  );

  const onMove = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div className={`[perspective:1200px] ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-white/[0.06] bg-charcoal p-7 transition-colors duration-500 hover:border-gold-deep/50 md:p-9"
      >
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background }} />

        <div className="relative flex items-start justify-between" style={{ transform: "translateZ(30px)" }}>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-deep/40 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            <ServiceIcon name={service.icon} className="h-6 w-6" />
          </span>
          <span className="font-mono text-xs tabular-nums tracking-[0.12em] text-gold-deep">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className={`relative mt-auto ${large ? "pt-24 md:pt-40" : "pt-16"}`} style={{ transform: "translateZ(20px)" }}>
          <h3
            className={`font-display font-normal leading-[1.02] tracking-[-0.01em] text-white ${large ? "text-[2.1rem] md:text-[3rem]" : "text-[1.85rem] md:text-[2.1rem]"}`}
          >
            {service.title}
          </h3>
          <p className="mt-4 max-w-sm text-[0.95rem] font-light leading-relaxed text-white/75">
            {service.description}
          </p>
          <Link
            href={`/contact?service=${service.slug}`}
            className="mt-7 inline-flex items-center gap-2 text-[0.78rem] font-mono font-medium uppercase tracking-[0.15em] text-gold transition-colors hover:text-gold-light"
          >
            Enquire Now
            <svg aria-hidden width="14" height="10" viewBox="0 0 14 10" className="transition-transform duration-500 group-hover:translate-x-1">
              <path d="M0 5h12M8 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
