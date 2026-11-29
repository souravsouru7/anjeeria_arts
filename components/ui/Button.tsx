"use client";

import Link from "next/link";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Variant = "primary" | "secondary" | "dark" | "outlineDark" | "outlineLight";

const styles: Record<Variant, string> = {
  // Brief: primary bg #D6B779 / text #080808, hover #E9D5A8
  primary: "bg-gold text-ink hover:bg-gold-light",
  // Brief: transparent, 1px gold border, gold text; hover gold bg + black text
  secondary:
    "border border-gold text-gold hover:bg-gold hover:text-ink",
  // Used on the gold CTA band
  dark: "bg-ink text-gold-light hover:bg-ink-2 hover:text-white",
  // Outline for light / gold backgrounds
  outlineDark: "border border-ink text-ink hover:bg-ink hover:text-gold-light",
  outlineLight: "border border-ivory text-ivory hover:bg-ivory hover:text-ink",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  magnetic?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  magnetic = true,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    if (!magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-[5px] px-6 py-3.5 text-[0.78rem] font-mono font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${styles[variant]} ${className}`;

  const inner = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
      <svg
        aria-hidden
        width="14"
        height="14"
        viewBox="0 0 14 14"
        className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </>
  );

  return (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      {external ? (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      )}
    </motion.span>
  );
}

export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[0.75rem] font-mono font-medium uppercase tracking-[0.15em] text-gold transition-colors hover:text-gold-light ${className}`}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
      </span>
      <svg aria-hidden width="14" height="10" viewBox="0 0 14 10" className="transition-transform duration-500 group-hover:translate-x-1">
        <path d="M0 5h12M8 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </Link>
  );
}
