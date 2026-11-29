import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { DrawLine, LineReveal, Reveal, ScrollWords } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us — A Creative Digital Agency in Hyderabad",
  description:
    "ANJEERA ARTS is a creative digital agency making promotional videos, reels and digital content. Learn how we understand a brand and turn ideas into impact.",
  alternates: { canonical: "/about" },
};

const approach = [
  {
    title: "Understand",
    body: "We start by listening: your brand, your audience, what you want to achieve and where the content will be seen.",
  },
  {
    title: "Concept",
    body: "We shape a clear creative idea and plan the story, tone and format before anything is produced.",
  },
  {
    title: "Create",
    body: "We produce the content, whether shot, edited or AI-assisted, with care for detail, pacing and brand consistency.",
  },
  {
    title: "Promote",
    body: "We deliver in the right formats for each platform so your content is ready to publish and promote.",
  },
];

const pillars = [
  {
    title: "Creative Video Production",
    body: "Brand films, product videos, corporate stories and reels, from concept and script to shoot, edit and final delivery.",
  },
  {
    title: "Digital Promotions",
    body: "Social-first content, influencer collaborations and campaigns planned for Instagram, YouTube and the platforms your audience uses.",
  },
  {
    title: "Brand Storytelling",
    body: "A clear idea behind every piece, so your content says who you are and gives people a reason to remember you.",
  },
];

const principles = [
  { title: "Story before spectacle", body: "Good visuals serve a clear message. The idea always comes first." },
  { title: "Made for the screen", body: "Vertical, square or widescreen, every piece is framed for where it will play." },
  { title: "Honest collaboration", body: "Clear communication, realistic timelines and work shaped together with you." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ANJEERA ARTS"
        lines={["A creative studio", "for brands that want", <em key="c" className="accent">to be seen.</em>]}
      />

      <section className="on-light bg-ivory py-28 text-ink md:py-40">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow">Who we are</p>
          </div>
          <div className="md:col-span-9">
            <ScrollWords
              className="font-display text-[2rem] font-light leading-[1.15] tracking-[-0.015em] md:text-[3.1rem]"
              text="ANJEERA ARTS is a creative digital agency in Hyderabad. We produce promotional videos and digital content that help brands introduce themselves, launch products and stay visible online, through films, reels and campaigns built around a clear idea."
            />
            <div className="mt-12 grid gap-8 text-muted md:grid-cols-2">
              <Reveal>
                <p>
                  Our work covers brand and product videos, fashion and lifestyle content, corporate
                  films, AI-assisted visuals, influencer collaborations and short-form social
                  content.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Whatever the format, the aim is the same: content that feels true to your brand
                  and gives people a reason to stop, watch and remember you.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink pt-28 md:pt-40">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-6">What we do</p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full rounded-[10px] border border-white/[0.06] bg-charcoal p-8 md:p-9">
                  <span className="font-mono text-xs tracking-[0.14em] text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 font-display text-[1.9rem] font-normal leading-[1.05] text-white">{p.title}</h3>
                  <p className="mt-4 text-[0.95rem] font-light leading-relaxed text-white/75">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-28 md:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <p className="eyebrow mb-6">Our approach</p>
              <LineReveal className="h2" lines={["From first idea", <em key="b" className="accent">to final frame.</em>]} />
              <p className="mt-6 max-w-xs text-white/75">
                A simple, transparent process so you always know what is happening and why.
              </p>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {approach.map((step, i) => (
              <li key={step.title}>
                <DrawLine className="bg-white/10" />
                <Reveal>
                  <div className="grid gap-4 py-10 md:grid-cols-[6rem_1fr] md:py-14">
                    <span className="font-mono text-xs font-medium tracking-[0.16em] text-gold-deep">
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-4xl font-light tracking-[-0.01em] md:text-[3.2rem] md:leading-none">{step.title}</h3>
                      <p className="mt-4 max-w-md text-white/75">{step.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
            <DrawLine className="bg-white/10" />
          </ol>
        </div>
      </section>

      <section className="on-light bg-ivory py-28 text-ink md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-6">What we value</p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full rounded-[10px] border border-sand bg-white/50 p-8 transition-colors duration-500 hover:border-gold">
                  <span className="mb-10 block h-px w-10 bg-gold" />
                  <h3 className="font-display text-[1.75rem] font-normal leading-tight">{p.title}</h3>
                  <p className="mt-3 text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Button href="/contact">Contact Us</Button>
          </Reveal>
        </div>
      </section>

      <CtaBand title={["Let's make", "something together."]} />
    </>
  );
}
