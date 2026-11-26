"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Button } from "./Button";
import { useIntro } from "@/lib/intro";

const ease = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { opened } = useIntro();
  // On Home, enter with the hero once the opener has lifted.
  const show = pathname !== "/" || opened;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 1, ease, delay: pathname === "/" ? 0.25 : 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 ${
          scrolled || open
            ? "border-b border-white/[0.06] bg-ink-2/95 py-3"
            : "border-b border-transparent bg-ink py-5"
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <Link href="/" aria-label={`${site.name} — Home`} className="relative z-10 block">
            <Image
              src="/brand/anjeera-logo.png"
              alt="ANJEERA ARTS logo"
              width={1059}
              height={521}
              priority
              className={`w-auto transition-[height] duration-500 ${scrolled ? "h-10" : "h-12 md:h-14"}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={`text-[0.8rem] font-mono font-medium uppercase tracking-[0.12em] transition-colors duration-300 hover:text-gold ${
                      isActive(item.href) ? "text-gold" : "text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-2 left-0 h-px w-full bg-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              ))}
            </ul>
            <Button href="/contact" className="!px-5 !py-3">
              Let&apos;s Talk
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-10 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className="relative block h-3 w-7">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-gold-light transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-gold-light transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink-2 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-white/[0.07]">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.06 }}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-baseline justify-between py-4 font-display text-5xl font-light ${
                          isActive(item.href) ? "text-gold" : "text-white"
                        }`}
                      >
                        {item.label}
                        <span className="font-mono text-xs tracking-[0.14em] text-gold-deep">0{i + 1}</span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                className="mt-auto space-y-4 pb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <a href={site.phoneHref} className="block text-lg text-gold-light">
                  {site.phone}
                </a>
                <a href={site.emailHref} className="block text-white/70">
                  {site.email}
                </a>
                <Button href="/contact" className="mt-4 w-full" magnetic={false}>
                  Let&apos;s Talk
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
