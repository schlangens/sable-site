import { Hero } from "@/components/sections/hero";
import { LogoWall } from "@/components/sections/logo-wall";
import { Pillars } from "@/components/sections/pillars";
import { Showcase } from "@/components/sections/showcase";
import { Workflow } from "@/components/sections/workflow";
import { MetricsBand } from "@/components/sections/metrics-band";
import { Quote } from "@/components/sections/quote";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoWall />
      <Pillars />
      <Showcase />
      <Workflow />
      <MetricsBand />
      <Quote
        quote="We cut agent incidents by two-thirds in a quarter. Sable is the first thing we wire into a new agent now — before we even write the prompt."
        name="Priya Nadkarni"
        role="Head of AI Platform, Northwind"
      />
      <CTA page="home" />
    </>
  );
}
