import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { countryNames } from "@/lib/country-names";
import { ContactMap } from "@/components/contact-map";
import { FAQ } from "@/components/faq";
import { PartnersMarquee } from "@/components/partners-marquee";
import { Reveal } from "@/components/reveal";
import { T } from "@/components/preferences";
import { PageHero, SectionHeading } from "@/components/ui";
import { common, localize, type Localized } from "@/lib/content";
import { createPageMetadata, siteConfig } from "@/lib/seo";

export const metadata = createPageMetadata("/contact");

const emailDomainStart = common.email.lastIndexOf("@") + 1;

const contactMethods: {
  icon: LucideIcon;
  title: Localized;
  value: ReactNode;
  href: string;
  detail?: Localized;
  external?: boolean;
}[] = [
  {
    icon: MapPin,
    title: localize("المقر الرئيسي", "Head office"),
    value: <T value={common.address} />,
    href: common.mapsUrl,
    external: true,
  },
  {
    icon: Phone,
    title: localize("اتصل بنا", "Call us"),
    value: <bdi dir="ltr">{common.phone}</bdi>,
    href: `tel:${common.phone}`,
    detail: localize(
      "متاحون طوال أيام الأسبوع لخدمتكم",
      "Available throughout the working week",
    ),
  },
  {
    icon: Mail,
    title: localize("راسلنا إلكترونيًا", "Email us"),
    value: (
      <bdi dir="ltr">
        {common.email.slice(0, emailDomainStart)}
        <wbr />
        {common.email.slice(emailDomainStart)}
      </bdi>
    ),
    href: `mailto:${common.email}`,
    detail: localize(
      "نرد على جميع الاستفسارات خلال 24 ساعة",
      "Replies within one business day",
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/illustrations/engineering-consultation.webp"
        className="contact-page-hero"
        eyebrow={localize(
          "خدمة العملاء والدعم الفني",
          "Client service & technical support",
        )}
        title={localize("تواصل مع خبرائنا", "Speak with our experts")}
        body={localize(
          "نحن هنا للإجابة على استفساراتكم الهندسية وتقديم الدعم اللازم لمشاريعكم القائمة والمستقبلية.",
          "We are here to answer your engineering questions and support your current and future projects.",
        )}
      />
      <section className="section">
        <div className="container contact-cards-grid">
          {contactMethods.map(
            ({ icon: Icon, title, value, href, detail, external }, index) => {
              const Card = href ? "a" : "div";
              return (
                <Reveal key={title.en} delay={index * 70}>
                  <Card
                    className="contact-card contact-method"
                    href={href || undefined}
                    target={href && external ? "_blank" : undefined}
                    rel={href && external ? "noopener noreferrer" : undefined}
                  >
                    <span className="icon-tile">
                      <Icon size={23} aria-hidden="true" />
                    </span>
                    <div className="contact-method-copy">
                      <h3>
                        <T value={title} />
                      </h3>
                      <p>{value}</p>
                      {detail && (
                        <p className="contact-method-detail">
                          <T value={detail} />
                        </p>
                      )}
                    </div>
                    {href && (
                      <ArrowUpRight
                        className="contact-method-arrow"
                        size={19}
                        aria-hidden="true"
                      />
                    )}
                  </Card>
                </Reveal>
              );
            },
          )}
        </div>
      </section>
      <section className="section section-muted">
        <div className="container contact-grid contact-grid-balanced">
          <Reveal className="contact-form-panel">
            <ContactForm countryNames={countryNames} />
          </Reveal>
          <Reveal className="contact-side">
            <section className="about-copy contact-info-group">
              <h2>
                <T value={localize("ساعات العمل", "Working hours")} />
              </h2>
              <div className="contact-card">
                <Clock3 size={22} />
                <h3>
                  <T
                    value={localize("السبت - الخميس", "Saturday – Thursday")}
                  />
                </h3>
                <p>
                  <T
                    value={localize(
                      "من 9:00 صباحًا إلى 5:00 مساءً",
                      "9:00 AM to 5:00 PM",
                    )}
                  />
                </p>
              </div>
            </section>
            <section className="about-copy contact-info-group">
              <h2>
                <T
                  value={localize("فروعنا الدولية", "International presence")}
                />
              </h2>
              <div className="contact-card">
                <h3>
                  <T value={localize("فرع ليبيا", "Libya office")} />
                </h3>
                <p>
                  <T value={localize("طرابلس - ليبيا", "Tripoli, Libya")} />
                </p>
                <a dir="ltr" href="tel:+218916789345">
                  +218 91 6789 345
                </a>
              </div>
            </section>
            <section className="about-copy contact-info-group">
              <h2>
                <T value={localize("تابعونا", "Follow us")} />
              </h2>
              <div className="social-links">
                <a
                  className="social-link"
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 24V13h3.7l.6-4.3H14V6c0-1.2.4-2.1 2.2-2.1h2.3V.2A31 31 0 0 0 15.2 0C12 0 9.7 2 9.7 5.7v3H6V13h3.7v11H14Z" />
                  </svg>
                  <span dir="ltr">Facebook</span>
                  <ArrowUpRight className="social-arrow" size={18} aria-hidden="true" />
                </a>

                <a
                  className="social-link"
                  href={siteConfig.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9.5h3V19ZM6.5 8.2A1.7 1.7 0 1 1 6.5 4.8a1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.6c0-1.1 0-2.5-1.6-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.9v1.3h.1a3.1 3.1 0 0 1 2.8-1.5c3 0 3.6 2 3.6 4.5V19Z"
                    />
                  </svg>
                  <span dir="ltr">LinkedIn</span>
                  <ArrowUpRight className="social-arrow" size={18} aria-hidden="true" />
                </a>
              </div>
            </section>
          </Reveal>
        </div>
      </section>
      {(common.mapsUrl || common.mapsEmbedUrl) && (
        <section className="section">
          <div className="container">
            <ContactMap />
          </div>
        </section>
      )}
      <section className="section">
        <div className="container">
          <SectionHeading
            centered
            title={localize("الأسئلة الشائعة", "Frequently asked questions")}
            body={localize(
              "كل ما تحتاج معرفته عن خدمات مجموعة فري إم.",
              "What clients most often ask about Frey-M services.",
            )}
          />
          <FAQ compact />
        </div>
      </section>
      <section className="section section-muted partner-section">
        <div className="container partner-heading">
          <div className="eyebrow centered">
            <span />
            <T value={localize("شركاء النجاح المعتمدون", "Trusted clients")} />
            <span />
          </div>
        </div>
        <PartnersMarquee />
      </section>
    </>
  );
}
