import { services } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { LineReveal } from "@/components/ui/Reveal";

export function CtaBand({
  title = ["Have a project", "in mind?"],
}: {
  title?: [string, string];
}) {
  const words = services.map((s) => s.title);
  return (
    <section className="relative overflow-hidden bg-gold py-24 text-ink md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none opacity-[0.09]">
        <div className="marquee flex w-max whitespace-nowrap font-display text-[5.5rem] font-light italic tracking-[-0.02em] md:text-[9rem]">
          {[...words, ...words].map((w, i) => (
            <span key={i} className="px-8">
              {w} <span className="px-6">/</span>
            </span>
          ))}
        </div>
      </div>
      <div className="container-x relative flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
        <LineReveal className="h1" lines={[title[0], <em key="a" className="accent !text-ink">{title[1]}</em>]} />
        <Button href="/contact" variant="dark">
          Let&apos;s Talk
        </Button>
      </div>
    </section>
  );
}
