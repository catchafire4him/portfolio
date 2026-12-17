import { Hero } from "@/components/home/Hero";
import {
  ContactSection,
  ServicesSection,
  StrengthsSection,
  WorkSection,
} from "@/components/home/Sections";
import { JsonLd } from "@/components/seo/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <WorkSection />
      <ServicesSection />
      <StrengthsSection />
      <ContactSection />
    </>
  );
}
