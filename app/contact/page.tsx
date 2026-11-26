import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact — Call, WhatsApp or Email",
  description:
    "Talk to ANJEERA ARTS about your next brand video, product film, reel or digital promotion. Call or WhatsApp +91 97015 97297 or email anjeeraarts86@gmail.com.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "Call",
    value: site.phone,
    href: site.phoneHref,
    cta: "Call now",
    icon: <path d="M5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 4.7 4.7l1.3-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A15 15 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />,
  },
  {
    label: "WhatsApp",
    value: site.phone,
    href: site.whatsappHref,
    cta: "Start a chat",
    external: true,
    icon: (
      <>
        <path d="M4 20l1.2-3.6A8 8 0 1 1 8 19z" />
        <path d="M9 9.2c.3 1.9 1.9 3.6 3.8 3.9l1-1 1.7.8c-.2 1-1 1.6-2 1.6A5.6 5.6 0 0 1 8 9c0-1 .6-1.8 1.6-2l.8 1.7z" />
      </>
    ),
  },
  {
    label: "Email",
    value: site.email,
    href: site.emailHref,
    cta: "Write to us",
    icon: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
        <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
      </>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="bg-ivory text-ink">
      <PageHero
        tone="light"
        eyebrow="Contact"
        lines={["Let's talk about", <em key="b" className="accent">your project.</em>]}
        lede="Share a few details and we'll get back to you. For a quicker reply, call or message us on WhatsApp."
      />

      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-3">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-[10px] border border-sand bg-white/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:bg-white"
                >
                  <span className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-gold-deep transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden>
                        {c.icon}
                      </svg>
                    </span>
                    <span className="eyebrow">{c.label}</span>
                  </span>
                  <span className="mt-10 break-all font-display text-[1.65rem] font-normal leading-tight">{c.value}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-mono font-medium uppercase tracking-[0.15em] text-gold-deep transition-colors group-hover:text-ink">
                    {c.cta}
                    <svg aria-hidden width="14" height="10" viewBox="0 0 14 10" className="transition-transform duration-500 group-hover:translate-x-1">
                      <path d="M0 5h12M8 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-24 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow mb-6">Enquiry form</p>
                <h2 className="h2">Tell us what you have in mind.</h2>
                <p className="mt-6 text-muted">
                  A few lines about your brand, the service you&apos;re interested in and your
                  timeline is all we need to get started.
                </p>
                <div className="mt-12 border-t border-sand pt-8">
                  <p className="eyebrow mb-3">Studio</p>
                  <address className="not-italic leading-relaxed text-ink/80">{site.address}</address>
                  <a
                    href={site.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-[0.72rem] font-mono font-medium uppercase tracking-[0.15em] text-gold-deep underline decoration-gold/50 underline-offset-4 hover:text-ink"
                  >
                    View area on Google Maps
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={0.1}>
                <Suspense fallback={<div className="h-[520px]" />}>
                  <ContactForm />
                </Suspense>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
