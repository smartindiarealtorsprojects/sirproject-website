import { Hero } from "@/components/hero/Hero";
import { FeaturedProjects } from "@/components/projects/FeaturedProjects";
import { CategoryShowcase } from "@/components/properties/CategoryShowcase";
import { AboutStory } from "@/components/sections/AboutStory";
import { FinalCta } from "@/components/sections/FinalCta";
import { LeaderSection } from "@/components/sections/LeaderSection";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { StatsBand } from "@/components/sections/StatsBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhySection } from "@/components/sections/WhySection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <AboutStory />
      <LeaderSection />
      <FeaturedProjects />
      <StatsBand />
      <WhySection />
      <PartnersStrip />
      <Testimonials />
      <FinalCta />
    </>
  );
}
