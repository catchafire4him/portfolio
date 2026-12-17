import { Hero } from "@/components/home/Hero";
import {
  ContactSection,
  ProcessSection,
  ServiceAreaSection,
  ServicesSection,
  TestimonialsSection,
  WorkSection,
} from "@/components/home/Sections";
import { JsonLd } from "@/components/seo/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <ServicesSection />
      <WorkSection />
      <ProcessSection />
      <ServiceAreaSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
