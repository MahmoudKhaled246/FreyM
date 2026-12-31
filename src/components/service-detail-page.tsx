import { CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProjectCard } from "@/components/cards";
import { FAQ } from "@/components/faq";
import { LocalizedLink as Link } from "@/components/localized-link";
import { T } from "@/components/preferences";
import { PageHero, SectionHeading } from "@/components/ui";
import { localize, projects, services } from "@/lib/content";
import { localizePath, type Language } from "@/lib/locale";
import { absoluteUrl, siteConfig } from "@/lib/seo";
import { serviceDetails } from "@/lib/service-details";

export function ServiceDetailPage({ slug, language }: { slug: string; language: Language }) {
  const service = services.find((item) => item.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();

  const href = `/services/${slug}`;
  const url = absoluteUrl(localizePath(href, language));
  const related = projects.filter((project) => detail.projectSlugs.includes(project.slug));
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: detail.title[language],
    description: detail.description[language],
    url,
    serviceType: service.title[language],
    image: absoluteUrl(service.image),
    provider: {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: siteConfig.fullName,
      alternateName: siteConfig.arabicName,
      url: absoluteUrl("/"),
    },
    areaServed: { "@type": "Country", name: "Egypt" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <PageHero image={service.image} eyebrow={localize("خدمات فري إم", "Frey-M services")} title={detail.title} body={service.description} />
      <Breadcrumbs siteUrl={siteConfig.url} items={[
        { href: "/services", label: localize("الخدمات", "Services") },
        { href, label: service.title },
      ]} />
      <section className="section service-detail-content">
        <div className="container project-record-layout">
          <div className="project-record-main">
            <h2><T value={localize("نظرة عامة على الخدمة", "Service overview")} /></h2>
            <p><T value={detail.overview} /></p>
            <h2><T value={localize("نطاق الأعمال", "Scope of services")} /></h2>
            <div className="project-scope-list">
              {service.features.map((feature) => (
                <div key={feature.en}><CheckCircle2 size={19} aria-hidden="true" /><T value={feature} /></div>
              ))}
            </div>
            <h2><T value={localize("كيف تبدأ مشروعك؟", "Planning your project")} /></h2>
            <p><T value={detail.planning} /></p>
          </div>
          <aside className="project-sidebar">
            <h2><T value={localize("ناقش مشروعك مع فريقنا", "Discuss your project")} /></h2>
            <p><T value={localize("أرسل متطلباتك لطلب عرض أو استشارة هندسية.", "Share your requirements to request a quote or engineering consultation.")} /></p>
            <Link href={`/contact?service=${slug}#contact-form`} className="button button-primary"><T value={localize("اطلب عرض سعر", "Request a quote")} /></Link>
            <a href={`tel:${siteConfig.phone}`} className="button button-secondary"><T value={localize("اتصل بنا", "Call us")} /></a>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section section-muted">
          <div className="container">
            <SectionHeading centered title={localize("سابقة أعمال ذات صلة", "Related project experience")} />
            <div className="project-grid">{related.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
          </div>
        </section>
      )}
      <section className="section section-muted">
        <div className="container">
          <SectionHeading centered title={localize("أسئلة شائعة عن الخدمة", "Frequently asked questions")} />
          <FAQ items={detail.faqs} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading title={localize("خدمات أخرى وسابقة الأعمال", "Other services and experience")} />
          <ul className="related-service-links">
            {slug === "maintenance" && (
              <li><Link href="/news/critical-maintenance"><T value={localize("الصيانة الوقائية في المنشآت الحيوية", "Preventive maintenance in critical facilities")} /></Link></li>
            )}
            {services.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug}><Link href={`/services/${item.slug}`}><T value={item.title} /></Link></li>
            ))}
            <li><Link href="/profile"><T value={localize("تصفح سابقة الأعمال حسب المحافظة", "Browse past work by governorate")} /></Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
