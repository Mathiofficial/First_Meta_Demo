import Hero from "@/components/Hero";
import { CompanyHighlights } from "@/components/CompanyHighlights";
import { CompanyPillars } from "@/components/CompanyPillars";
import { ConstructionSection } from "@/components/ConstructionSection";
import { PrecisionDrillingSection } from "@/components/PrecisionDrillingSection";
import { SupportSparesSection } from "@/components/SupportSparesSection";
import { InnovationSection } from "@/components/InnovationSection";
import { SoftwareSolutionsSection } from "@/components/SoftwareSolutionsSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RevealOnScroll />

      <CompanyHighlights />
      <CompanyPillars />
      <ConstructionSection />
      <PrecisionDrillingSection />
      <SupportSparesSection />
      <InnovationSection />
      <SoftwareSolutionsSection />

    </>
  );
}
