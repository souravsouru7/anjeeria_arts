import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ANJEERA ARTS collects, uses and protects the details you share through our contact form.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "What we collect",
    body: "When you send an enquiry through our contact form, we collect your name, phone number, email address (if given), the service you are interested in and your message. We do not ask for any payment or sensitive personal information.",
  },
  {
    title: "How we use it",
    body: "We use these details only to reply to your enquiry and to discuss your project with you. We do not sell, rent or share your information with third parties for marketing.",
  },
  {
    title: "How it is delivered",
    body: "Form submissions are sent to our business email through a secure email delivery service. We keep enquiries only as long as needed to respond and manage our work with you.",
  },
  {
    title: "WhatsApp, phone and email",
    body: "If you contact us on WhatsApp, by phone or by email, your messages are handled by those services under their own privacy policies.",
  },
  {
    title: "Your choices",
    body: `You can ask us to update or delete the details you have shared at any time by emailing ${site.email} or calling ${site.phone}.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-ivory text-ink">
      <PageHero tone="light" eyebrow="Privacy Policy" lines={["Your details,", <em key="b" className="accent">handled with care.</em>]} />
      <section className="pb-24 md:pb-32">
        <div className="container-x max-w-3xl">
          <div className="divide-y divide-sand border-y border-sand">
            {sections.map((s) => (
              <div key={s.title} className="py-8 md:py-10">
                <h2 className="font-display text-[1.75rem] font-normal leading-tight">{s.title}</h2>
                <p className="mt-3 text-muted">{s.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted">Last updated: November 2026.</p>
        </div>
      </section>
    </div>
  );
}
