"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; message: string };

const field =
  "peer w-full border-0 border-b border-sand bg-transparent px-0 pb-3 pt-6 text-[1.05rem] text-ink outline-none transition-colors placeholder:text-transparent focus:border-gold-deep";
const label =
  "pointer-events-none absolute left-0 top-6 origin-left text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:tracking-[0.18em] peer-focus:uppercase peer-focus:text-gold-deep peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.18em]";

export function ContactForm() {
  const params = useSearchParams();
  const preset = services.find((s) => s.slug === params.get("service"))?.title ?? "";
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus({ kind: "ok" });
      form.reset();
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status.kind === "ok" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-[10px] border border-gold/60 bg-white/60 p-10"
            role="status"
          >
            <span className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="M3 9.5 7 13l8-8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <h3 className="font-display text-3xl font-normal">Thank you, your enquiry is in.</h3>
            <p className="mt-3 text-muted">We&apos;ll get back to you shortly. For anything urgent, call or WhatsApp us on {site.phone}.</p>
            <button
              type="button"
              onClick={() => {
                startedAt.current = Date.now();
                setStatus({ kind: "idle" });
              }}
              className="mt-8 text-xs font-mono font-medium uppercase tracking-[0.15em] text-gold-deep hover:text-ink"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
            noValidate={false}
          >
            {/* honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Company website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="relative">
              <input id="name" name="name" required maxLength={80} placeholder="Name" autoComplete="name" className={field} />
              <label htmlFor="name" className={label}>Name</label>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="relative">
                <input id="phone" name="phone" type="tel" required maxLength={18} placeholder="Phone" autoComplete="tel" inputMode="tel" className={field} />
                <label htmlFor="phone" className={label}>Phone</label>
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" maxLength={120} placeholder="Email" autoComplete="email" className={field} />
                <label htmlFor="email" className={label}>Email (optional)</label>
              </div>
            </div>
            <div className="relative">
              <label htmlFor="service" className="block text-xs font-mono font-medium uppercase tracking-[0.14em] text-gold-deep">
                Service interested in
              </label>
              <select
                id="service"
                name="service"
                defaultValue={preset}
                required
                className="mt-2 w-full cursor-pointer appearance-none border-0 border-b border-sand bg-transparent px-0 pb-3 pt-2 text-[1.05rem] text-ink outline-none focus:border-gold-deep"
              >
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Not sure yet">Not sure yet</option>
              </select>
              <svg aria-hidden className="pointer-events-none absolute bottom-4 right-1 text-gold-deep" width="12" height="8" viewBox="0 0 12 8">
                <path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
            <div className="relative">
              <textarea id="message" name="message" required rows={4} maxLength={2000} placeholder="Message" className={`${field} resize-none`} />
              <label htmlFor="message" className={label}>Tell us about your project</label>
            </div>

            <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="inline-flex items-center justify-center gap-3 rounded-[5px] bg-gold px-8 py-4 text-[0.78rem] font-mono font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-gold-light disabled:opacity-60"
              >
                {status.kind === "sending" ? "Sending…" : "Send Enquiry"}
              </button>
              <p className="text-sm text-muted">
                Prefer to chat?{" "}
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-gold underline-offset-4">
                  Message us on WhatsApp
                </a>
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted">
              We use these details only to reply to your enquiry. See our{" "}
              <Link href="/privacy" className="underline decoration-gold underline-offset-4 hover:text-ink">
                Privacy Policy
              </Link>
              .
            </p>

            <AnimatePresence>
              {status.kind === "error" && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-[8px] border border-[#b4532a]/40 bg-[#b4532a]/[0.06] px-5 py-4 text-sm text-[#7a3519]"
                >
                  {status.message}{" "}
                  <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                    WhatsApp us
                  </a>{" "}
                  or{" "}
                  <a href={site.phoneHref} className="font-semibold underline">
                    call {site.phone}
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
