"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { LineReveal } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

/** Header block for inner pages: eyebrow, masked headline, lede, slow-drifting gold arc. */
export function PageHero({
  eyebrow,
  lines,
  lede,
  tone = "dark",
  children,
}: {
  eyebrow: string;
  lines: ReactNode[];
  lede?: string;
  tone?: "dark" | "light";
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section
      className={`relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-52 ${dark ? "bg-ink text-white" : "on-light bg-ivory text-ink"}`}
    >
      <motion.svg
        aria-hidden
        viewBox="0 0 800 800"
        className="pointer-events-none absolute -right-40 -top-24 h-[640px] w-[640px] md:-right-24 md:h-[820px] md:w-[820px]"
        initial={{ rotate: -20, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <defs>
          <linearGradient id="arc" x1="0" x2="1">
            <stop offset="0" stopColor="#A9864B" stopOpacity="0" />
            <stop offset="0.5" stopColor="#D6B779" stopOpacity={dark ? 0.55 : 0.7} />
            <stop offset="1" stopColor="#A9864B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="400"
          cy="400"
          r="330"
          fill="none"
          stroke="url(#arc)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, ease, delay: 0.2 }}
        />
        <motion.circle
          cx="400"
          cy="400"
          r="250"
          fill="none"
          stroke="url(#arc)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 0.7 }}
          transition={{ duration: 2.6, ease, delay: 0.4 }}
        />
      </motion.svg>

      <div className="container-x relative">
        <motion.p
          className="eyebrow mb-8 flex items-center gap-4"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
        >
          <span className="h-px w-10 bg-gold-deep" />
          {eyebrow}
        </motion.p>
        <LineReveal
          as="h1"
          animateOnMount
          delay={0.3}
          className={`h1 max-w-4xl ${dark ? "text-white" : "text-ink"}`}
          lines={lines}
        />
        {lede && (
          <motion.p
            className={`mt-8 max-w-xl text-lg font-light leading-relaxed ${dark ? "text-white/78" : "text-muted"}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.65 }}
          >
            {lede}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
