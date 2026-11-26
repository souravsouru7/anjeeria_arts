import { ArrowLink } from "@/components/ui/Button";
import { DrawLine, Reveal, ScrollWords } from "@/components/ui/Reveal";

export function Intro() {
  return (
    <section className="on-light relative bg-ivory py-28 text-ink md:py-40">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <Reveal>
            <p className="eyebrow">Creative Digital Agency</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">01 — Introduction</p>
          </Reveal>
        </div>
        <div className="md:col-span-9">
          <ScrollWords
            className="font-display text-[2.1rem] font-light leading-[1.12] tracking-[-0.015em] md:text-[3.4rem]"
            text="ANJEERA ARTS is a creative digital agency crafting promotional videos and digital content. We turn brand ideas into films, reels and campaigns that people stop, watch and remember."
          />
          <DrawLine className="mt-14 bg-sand" />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <Reveal>
              <p className="max-w-md text-muted">
                From a single product video to an ongoing stream of social content, we shape each
                project around your brand: what it stands for, who it speaks to and where it needs
                to be seen.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="md:justify-self-end md:self-end">
              <ArrowLink href="/about" className="!text-gold-deep hover:!text-ink">
                About ANJEERA ARTS
              </ArrowLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
