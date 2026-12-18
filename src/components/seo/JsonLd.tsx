import { headers } from "next/headers";
import { site } from "@/content/site";

/**
 * Nonce-protected LocalBusiness / ProfessionalService JSON-LD structured data.
 * Only emits contact fields (email, telephone) when configured in env.
 */
export async function JsonLd() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    name: site.name,
    url: site.url,
    description: site.description,
    founder: {
      "@type": "Person",
      name: site.founder,
    },
    areaServed: [
      ...site.serviceCities.map((city) => ({
        "@type": "City",
        name: city,
        containedInPlace: {
          "@type": "State",
          name: "California",
        },
      })),
      {
        "@type": "AdministrativeArea",
        name: site.region,
      },
    ],
    serviceType: [
      "AI & Workflow Audit",
      "Focused Automation",
      "Unblock & Build (AI / No-Code App Consulting)",
      "Custom Operations Systems",
      "Monthly Care & Tuning",
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
    sameAs: [site.github],
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
  };

  const safeJson = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
