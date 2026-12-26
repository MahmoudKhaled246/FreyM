import { companyMap } from "@/lib/company-location";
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
      email: siteConfig.email,
      telephone: siteConfig.phone,
      sameAs: [siteConfig.facebookUrl, siteConfig.linkedInUrl],
      hasMap: companyMap.link,
      areaServed: { "@type": "Country", name: "Egypt" },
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
        contactType: "customer service",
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
