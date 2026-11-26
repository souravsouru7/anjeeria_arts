import type { Metadata } from "next";
import { services } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services — Brand, Product, Corporate & Social Media Videos",
  description:
    "Brand promotion videos, product videos, fashion & lifestyle promotion, corporate videos, AI-generated promotional videos, influencer promotion and Instagram reels by ANJEERA ARTS.",
  alternates: { canonical: "/services" },
};

// 3-column grid, 7 cards: [2,1] [1,1,1] [1,2]
const spans = [
  "lg:col-span-2",
  "",
  "",
  "",
  "",
  "",
  "lg:col-span-2",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        lines={["Seven services.", <span key="b">One focus: <em className="accent">your brand.</em></span>]}
        lede="Promotional videos and digital content, planned around your brand and made for the platforms your audience actually uses. Pick a service to start a conversation."
      />

      <section className="bg-ink pb-28 md:pb-40">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.08} className={`${spans[i]} md:[&:last-child]:col-span-2 lg:[&:last-child]:col-span-2`}>
                <ServiceCard service={s} index={i} large={spans[i] !== ""} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-light bg-ivory py-24 text-ink md:py-32">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-5">Not sure where to start?</p>
            <h2 className="h2">Tell us what you want people to feel, and we&apos;ll shape the format around it.</h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7 md:self-end" delay={0.1}>
            <p className="text-muted">
              Many projects combine services, such as a brand film cut down into reels, or a
              product video supported by creator content. Share your idea, timeline and the
              platforms you&apos;re focused on, and we&apos;ll suggest the right mix.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
