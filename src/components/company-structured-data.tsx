import { companyMap } from "@/lib/company-location";
import { executiveLeader, services } from "@/lib/content";
import { absoluteUrl, siteConfig } from "@/lib/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: absoluteUrl("/"),
      name: siteConfig.fullName,
      alternateName: [
        siteConfig.name,
        "FreyM",
        "Frey M",
        siteConfig.arabicName,
        "فري ام",
      ],
      inLanguage: ["ar-EG", "en"],
      publisher: { "@id": absoluteUrl("/#organization") },
    },
    {
      "@type": "GeneralContractor",
      "@id": absoluteUrl("/#organization"),
      name: siteConfig.fullName,
      alternateName: [siteConfig.name, "FreyM", "Frey M", siteConfig.arabicName, "فري ام"],
      url: absoluteUrl("/"),
      description: siteConfig.description,
      founder: {
        "@type": "Person",
        "@id": absoluteUrl("/about#leadership-message"),
        name: executiveLeader.name.ar.trim(),
        alternateName: executiveLeader.name.en,
        jobTitle: executiveLeader.role.ar,
        image: absoluteUrl(executiveLeader.image),
        worksFor: { "@id": absoluteUrl("/#organization") },
      },
      email: siteConfig.email,
      telephone: siteConfig.phone,
      sameAs: [siteConfig.facebookUrl, siteConfig.linkedInUrl],
      hasMap: companyMap.link,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "17:00",
      },
      areaServed: [
        { "@type": "City", name: "بركة السبع" },
        { "@type": "AdministrativeArea", name: "المنوفية" },
        { "@type": "Country", name: "Egypt" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "خدمات فري إم",
        itemListElement: services.map(({ slug, title }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": absoluteUrl(`/services/${slug}#service`),
            name: title.ar,
            alternateName: title.en,
          },
        })),
      },
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/brand/frey-m-logo-adaptive.png"),
        contentUrl: absoluteUrl("/images/brand/frey-m-logo-adaptive.png"),
        width: 1254,
        height: 1254,
      },
      image: absoluteUrl("/images/field/foundation-site-a.webp"),
      address: {
        "@type": "PostalAddress",
        streetAddress: "شارع مسجد الأبرار",
        addressLocality: "بركة السبع",
        addressRegion: "المنوفية",
        addressCountry: "EG",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        email: siteConfig.email,
        contactType: "business enquiries",
        availableLanguage: ["Arabic", "English"],
      },
    },
  ],
};

export function CompanyStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
