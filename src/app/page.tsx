import { Hero } from '@/components/sections/Hero';
import { FeaturedProductCategories } from '@/components/sections/FeaturedProductCategories';
import { ExportHighlights } from '@/components/sections/ExportHighlights';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { SEOTextBlock } from '@/components/sections/SEOTextBlock';

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProductCategories />
      <WhyChooseUs />
      <ExportHighlights />
      <SEOTextBlock
        title="India's Premium Medical Hygiene Export — Backed by Compliance & Traceability"
        content="Real Hygiene Pvt. Ltd., based in Mahesana, Gujarat, is a certified exporter of premium orthopedic bandages, clinical dressings, and wound care products. Operating our own advanced manufacturing facilities in Mahesana, we offer continuous production capacity, stringent quality control, and reliable bulk supply for global importers. Our products are certified under CE, ISO 13485, and GMP, meeting the stringent import requirements of hospitals and distributors in over 11 countries worldwide."
      />
    </main>
  );
}
