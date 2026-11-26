import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { ServicesTrack } from "@/components/sections/ServicesTrack";
import { WhyUs } from "@/components/sections/WhyUs";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: { absolute: "ANJEERA ARTS — Ideas into Impact | Creative Video & Digital Promotion" },
  description:
    "ANJEERA ARTS creates brand films, product videos, reels and digital promotions that help brands stand out. Creative digital agency in Hyderabad.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesTrack />
      <WhyUs />
      <CtaBand />
    </>
  );
}
