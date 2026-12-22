"use client";

import { LocalizedLink as Link } from "@/components/localized-link";
import { usePreferences } from "@/components/preferences";
import { localizePath } from "@/lib/locale";
import type { Localized } from "@/lib/content";

type Breadcrumb = { href: string; label: Localized };

export function Breadcrumbs({ items, siteUrl }: { items: Breadcrumb[]; siteUrl: string }) {
  const { language } = usePreferences();
  const trail = [{ href: "/", label: { ar: "الرئيسية", en: "Home" } }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label[language],
      item: new URL(localizePath(item.href, language), siteUrl).href,
    })),
  };
  return (
    <nav className="container page-breadcrumbs" aria-label={language === "ar" ? "مسار الصفحة" : "Breadcrumb"}>
      <ol>
        {trail.map((item, index) => (
          <li key={item.href}>
            {index === trail.length - 1 ? <span aria-current="page">{item.label[language]}</span> : <Link href={item.href}>{item.label[language]}</Link>}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </nav>
  );
}
