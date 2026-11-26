import { values } from "@/lib/site";
import { DrawLine, LineReveal, Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <section className="on-light bg-ivory py-28 text-ink md:py-40">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-6">03 — Why ANJEERA ARTS</p>
            <LineReveal className="h2" lines={["Ideas first.", "Then everything", <em key="e" className="accent">else follows.</em>]} />
          </div>
          <Reveal className="md:col-span-5 md:col-start-8 md:self-end" delay={0.1}>
            <p className="text-muted">
              We keep things simple: understand the brand, find the idea worth telling, and make it
              beautifully for the screen it will live on.
            </p>
          </Reveal>
        </div>

        <ul className="mt-20">
          {values.map((v, i) => (
            <li key={v.title} className="group">
              <DrawLine className="bg-sand" delay={i * 0.08} />
              <Reveal delay={i * 0.06}>
                <div className="grid items-center gap-4 py-9 md:grid-cols-12 md:gap-10 md:py-12">
                  <span className="text-outline text-7xl leading-none tracking-tight transition-colors duration-500 group-hover:text-gold md:col-span-2 md:text-8xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-3xl font-normal tracking-[-0.01em] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2 md:col-span-5 md:text-[2.6rem] md:leading-none">
                    {v.title}
                  </h3>
                  <p className="text-muted md:col-span-5">{v.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
          <DrawLine className="bg-sand" />
        </ul>
      </div>
    </section>
  );
}
