import Image from "next/image";
import Link from "next/link";
import { nav, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-24 text-white">
      <div className="container-x">
        <div className="hairline mb-16 opacity-60" />
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image
              src="/brand/anjeera-logo.png"
              alt="ANJEERA ARTS logo"
              width={1059}
              height={521}
              className="h-20 w-auto"
            />
            <p className="mt-7 max-w-xs text-[0.95rem] font-light leading-relaxed text-white/75">
              A creative digital agency producing promotional videos, reels and digital
              content that help brands stand out.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Pages</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/80 transition-colors hover:text-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/contact?service=${s.slug}`}
                    className="text-[0.92rem] text-white/75 transition-colors hover:text-gold"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Contact</p>
            <ul className="space-y-3 text-[0.95rem]">
              <li>
                <a href={site.phoneHref} className="text-gold-light transition-colors hover:text-gold">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="break-all text-white/80 transition-colors hover:text-gold">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-white/80 transition-colors hover:text-gold">
                  WhatsApp
                </a>
              </li>
              <li className="pt-2 text-white/72">{site.address}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container-x mt-24">
        <p
          aria-hidden
          className="text-outline select-none whitespace-nowrap text-[15vw] leading-[0.85] tracking-[-0.03em] opacity-50 lg:text-[12rem]"
        >
          Ideas into impact
        </p>
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="container-x flex flex-col gap-2 pb-20 pt-7 text-xs md:pb-7 tracking-wide text-white/70 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} ANJEERA ARTS. All rights reserved.{" "}
            <Link href="/privacy" className="ml-2 underline decoration-white/20 underline-offset-4 hover:text-gold">
              Privacy Policy
            </Link>
          </p>
          <p className="font-display text-base italic text-gold-deep">ANJEERA ARTS • {site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
