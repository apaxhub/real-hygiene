import { Hero } from "@/components/sections/Hero";
import { FeaturedProductCategories } from "@/components/sections/FeaturedProductCategories";
import { ExportHighlights } from "@/components/sections/ExportHighlights";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { SEOTextBlock } from "@/components/sections/SEOTextBlock";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProductCategories />
      <WhyChooseUs />
      <ExportHighlights />
      <SEOTextBlock
        title="Dependable Clinical Bandages & Orthopedic Supplies"
        content="Real Hygiene Pvt. Ltd., based in GIDC Ranasan, Vijapur, Mahesana, Gujarat, is a trusted manufacturer and exporter of sterile medical bandages, orthopedic supports, and surgical gauze. We offer reliable bulk supply for global hospitals and distributors. Our products are manufactured under rigorous quality controls, meeting the stringent requirements of healthcare facilities across the Middle East, Africa, Asia, and worldwide."
      />
    </main>
  );
}
