import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import { LocalizedLink as Link } from "@/components/localized-link";
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  Check,
  ExternalLink,
  Headphones,
  ShieldCheck,
} from "lucide-react";
import {
  CompanyCard,
  NewsCard,
  ProjectCard,
  ServiceCard,
} from "@/components/cards";
import { CompanyStructuredData } from "@/components/company-structured-data";
import { AnimatedStats } from "@/components/animated-stats";
import { CEOMessageSection } from "@/components/ceo-message";
import { ContactForm } from "@/components/contact-form";
import { countryNames } from "@/lib/country-names";
import { FAQ } from "@/components/faq";
import { FilmPreviewModal } from "@/components/film-preview-modal";
import { HomeHeroVideo } from "@/components/home-hero-video";
import { PartnersMarquee } from "@/components/partners-marquee";
import { Reveal } from "@/components/reveal";
import { T } from "@/components/preferences";
import { Eyebrow, SectionHeading } from "@/components/ui";
import {
  common,
  companies,
  localize,
  newsItems,
  processSteps,
  projects,
  services,
} from "@/lib/content";

const stats = [
  {
    value: 8,
    prefix: "",
    label: localize("مشروعات قيد التنفيذ", "Projects in progress"),
  },
  {
    value: 332,
    prefix: "",
    label: localize("بند أعمال في سجلنا", "Work archive entries"),
  },
  {
    value: 60,
    label: localize("منشأة وجهة خدمناها", "Facilities and organizations served"),
  },
  {
    value: 8,
    label: localize("سنوات خبرة", "Years of experience"),
  },
];

const heroHighlights = [
  {
    icon: BadgeCheck,
    label: localize("خبرة موثوقة", "Trusted expertise"),
  },
  {
    icon: ShieldCheck,
    label: localize("جودة مُحكمة", "Measured quality"),
  },
  {
    icon: Headphones,
    label: localize("دعم مستمر", "Ongoing support"),
  },
];

const promises = [
  {
    icon: BadgeCheck,
    title: localize("عامل الخبرة والتاريخ", "Experience with a track record"),
    body: localize(
      "نمتلك خبرة طويلة في إدارة المشاريع الهندسية الكبرى والبنية التحتية الدقيقة.",
      "Deep delivery experience across large engineering and critical-infrastructure projects.",
    ),
  },
  {
    icon: ShieldCheck,
    title: localize("جودة العمل القياسية", "Quality as a standard"),
    body: localize(
      "الالتزام بمعايير السلامة والجودة في كافة مراحل العمل من التخطيط حتى التسليم.",
      "Safety and quality are built into every phase, from planning through handover.",
    ),
  },
  {
    icon: Headphones,
    title: localize("دعم واستجابة 24/7", "Responsive support"),
    body: localize(
      "فرق طوارئ وصيانة متخصصة لمتابعة المشروعات دون انقطاع.",
      "Specialist maintenance and response teams keep operations moving.",
    ),
  },
];

export const metadata = createPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <CompanyStructuredData />
      <section className="home-hero">
        <HomeHeroVideo />
        <div className="container home-hero-inner">
          <div className="home-hero-main">
            <div className="home-hero-copy">
              <div className="hero-badge">
                <span aria-hidden="true" />
                <T
                  value={localize(
                    "حلول هندسية متكاملة",
                    "Integrated engineering solutions",
                  )}
                />
              </div>
              <p className="home-hero-promise">
                <T
                  value={localize(
                    "دقة في التخطيط، إتقان في التنفيذ",
                    "Precision in planning, excellence in execution",
                  )}
                />
              </p>
              <h1>
                <span className="home-hero-title-line">
                  <T value={localize("نبني ما", "We build what")} />
                </span>
                {" "}
                <span className="home-hero-title-line home-hero-title-accent">
                  <T value={localize("يستحق أن يدوم", "deserves to last")} />
                </span>
              </h1>
              <p className="lead">
                <T
                  value={localize(
                    "مجموعة فري إم شركة مقاولات مقرها بركة السبع بالمنوفية، متخصصة في التشييد وإدارة المشروعات والتجهيزات الطبية والصيانة والتوريدات في مصر.",
                    "Based in Berket El Sabaa, Menoufia, Frey-M Group provides construction, project management, medical fit-outs, maintenance and supplies in Egypt.",
                  )}
                />
              </p>
              <ul className="home-hero-highlights">
                {heroHighlights.map(({ icon: Icon, label }) => (
                  <li key={label.ar}>
                    <span className="home-hero-highlight-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={2.35} />
                    </span>
                    <T value={label} />
                  </li>
                ))}
              </ul>
              <div className="button-row">
                <Link className="button button-primary" href="/projects">
                  <T value={common.exploreProjects} />
                  <ArrowLeft size={18} />
                </Link>
                <Link className="button button-secondary" href="/contact">
                  <T value={common.contactUs} />
                </Link>
              </div>
            </div>
            <FilmPreviewModal />
          </div>
          <AnimatedStats items={stats} className="home-hero-stats" />
        </div>
      </section>

      <section className="feature-strip">
        <h2 className="sr-only"><T value={localize("مميزات مجموعة فري إم", "Frey-M strengths")} /></h2>
        <div className="container feature-grid">
          {promises.map(({ icon: Icon, title, body }, index) => (
            <Reveal className="feature-card" key={title.ar} delay={index * 70}>
              <Icon size={27} />
              <div>
                <h3>
                  <T value={title} />
                </h3>
                <p>
                  <T value={body} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container about-split">
          <Reveal className="about-visual">
            <Image
              src="/images/field/structural-site.webp"
              alt="فريق فري إم الهندسي يراجع أعمال مشروع إنشائي"
              fill
              quality={90}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="about-visual-note">
              <Building2 size={27} className="gold" />
              <div>
                <small className="gold">
                  <T
                    value={localize(
                      "شعارنا في الميدان ",
                      "Our field principle ",
                    )}
                  />
                </small>
                <strong>
                  <T
                    value={localize(
                      "الدقة في التخطيط • الإتقان في التنفيذ",
                      "Plan precisely. Deliver exceptionally.",
                    )}
                  />
                </strong>
              </div>
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <Eyebrow>
              <T value={localize("عن مجموعة فري إم", "About Frey-M Group")} />
            </Eyebrow>
            <h2>
              <T
                value={localize(
                  "أكثر من 8 أعوام من الخبرة في صياغة المشهد الإنشائي",
                  "More than 8 years of expertise shaping the built environment",
                )}
              />
            </h2>
            <p>
              <T
                value={localize(
                  "على مدار أكثر من 8 أعوام، طوّرت مجموعة Frey-M منظومة متكاملة للمقاولات والهندسة في مصر والشرق الأوسط وأفريقيا؛ تجمع التشييد والبنية التحتية والتشطيبات والمنشآت المعدنية والتوريدات والاستشارات داخل فريق واحد. ونستثمر باستمرار في أحدث تقنيات البناء وتدريب كوادرنا لنضمن تنفيذًا آمنًا ودقيقًا وخدمة تحافظ على ثقة عملائنا.",
                  "For more than 8 years, Frey-M has built an integrated contracting and engineering system across Egypt, the Middle East and Africa—bringing construction, infrastructure, fit-out, steel structures, supply and consultancy together in one team. We continually invest in modern building technology and specialist training to deliver safely, precisely and reliably.",
                )}
              />
            </p>
            <div className="check-grid">
              {[
                localize(
                  "إشراف هندسي ورقابة فنية شاملة",
                  "Comprehensive engineering oversight",
                ),
                localize(
                  "التزام صارم بالجداول الزمنية",
                  "Disciplined schedules",
                ),
                localize(
                  "شراكات استراتيجية مع كبرى الهيئات",
                  "Strategic institutional partnerships",
                ),
                localize(
                  "كوادر فنية مدربة على أحدث النظم",
                  "Specialist, trained technical teams",
                ),
              ].map((item) => (
                <div className="check-item" key={item.ar}>
                  <Check size={17} />
                  <T value={item} />
                </div>
              ))}
            </div>
            <Link className="button button-primary" href="/about">
              <T
                value={localize(
                  "تعرف على المجموعة وتاريخنا",
                  "Discover our group and history",
                )}
              />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow={localize("مجالات التخصص", "Areas of expertise")}
            title={localize(
              "حلول وخدمات هندسية متكاملة",
              "Integrated engineering solutions",
            )}
            body={localize(
              "نقدم منظومة شاملة تغطي كافة مراحل البناء والتجهيز والتشغيل لتلبية متطلبات المشروعات الحكومية والصناعية والخاصة.",
              "A connected service system covering construction, fit-out and operations for public, industrial and private projects.",
            )}
          />
          <div className="service-grid">
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                visual
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            centered
            eyebrow={localize(
              "منهجية العمل الهندسية",
              "Engineering methodology",
            )}
            title={localize(
              "كيف ندير وننفذ المشروعات الكبرى",
              "How we deliver major projects",
            )}
            body={localize(
              "نعتمد نموذج عمل هندسي دقيق يضمن سلامة المعايير وتحقيق أعلى مستويات الجودة من نقطة البداية وحتى التسليم والتشغيل.",
              "A disciplined project system protects quality, safety and accountability from first study to handover.",
            )}
          />
          <div className="process-grid process-grid-six">
            {processSteps.slice(0, 6).map(({ title, description }, index) => (
              <Reveal
                className="process-step"
                key={title.ar}
                delay={index * 55}
                tabIndex={0}
              >
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <h3>
                  <T value={title} />
                </h3>
                <p>
                  <T value={description} />
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={localize("آخر الأخبار والرؤى", "News & insights")}
            title={localize(
              "من مواقعنا وغرفة الأخبار",
              "From our sites and newsroom",
            )}
            body={localize(
              "تحديثات مختارة من المشروعات وممارسات الصيانة والحلول الهندسية التي تطور أداء المنشآت.",
              "Selected project updates and practical insight into maintenance and engineering performance.",
            )}
          />
          <div className="news-grid">
            {newsItems.map((item, index) => (
              <NewsCard key={item.slug} item={item} index={index} />
            ))}
          </div>
          <div className="section-action">
            <Link className="button button-secondary" href="/news">
              <T value={localize("استعرض كل الأخبار", "View all news")} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow={localize("سجل الإنجازات", "Selected work")}
            title={localize(
              "مشروعات واقعية نعتز بتنفيذها",
              "Projects we are proud to deliver",
            )}
            body={localize(
              "نماذج من مشروعاتنا في القطاعات الطبية والإنشائية والتوريدات والصيانة.",
              "Selected medical, construction, supply and maintenance projects.",
            )}
          />
          <div className="project-grid home-project-grid">
            {projects.slice(0, 4).map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="companies">
        <div className="container">
          <SectionHeading
            centered
            eyebrow={localize("الهيكل المؤسسي", "Group structure")}
            title={localize("شركات مجموعة فري إم", "Frey-M group companies")}
            body={localize(
              "ثلاثة كيانات تكاملية متخصصة تغطي كافة الأنشطة الهندسية والتنفيذية والتوريدات.",
              "Three complementary specialist entities across engineering, delivery and supply.",
            )}
          />
          <div className="company-grid">
            {companies.map((company, index) => (
              <CompanyCard
                key={company.number}
                company={company}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <CEOMessageSection />

      <section className="section partner-section">
        <div className="container partner-heading">
          <div className="eyebrow centered">
            <span />
            <T
              value={localize(
                "شركاء النجاح والجهات المعتمدة",
                "Trusted institutions",
              )}
            />
            <span />
          </div>
        </div>
        <PartnersMarquee />
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            centered
            eyebrow={localize("الأسئلة الشائعة", "Frequently asked questions")}
            title={localize(
              "إجابات على استفسارات عملائنا",
              "Answers for our clients",
            )}
            body={localize(
              "تعرف على تفاصيل خدماتنا وآليات التعاقد ونطاق أعمال مجموعة فري إم.",
              "Key details about our services, engagement model and capabilities.",
            )}
          />
          <FAQ />
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-side">
            <Eyebrow>
              <T value={localize("تواصل معنا", "Contact us")} />
            </Eyebrow>
            <div className="about-copy">
              <h2>
                <T
                  value={localize(
                    "جاهزون لبدء مشروعك القادم وتلبية احتياجاتك",
                    "Ready to shape your next project",
                  )}
                />
              </h2>
              <p>
                <T
                  value={localize(
                    "فريقنا الهندسي والاستشاري مستعد لدراسة متطلبات مشروعك وتقديم الحلول الهندسية والتقنية الأنسب.",
                    "Our engineering and consulting team is ready to study your requirements and recommend the right delivery path.",
                  )}
                />
              </p>
            </div>
            <div className="contact-card">
              <h3>
                <T
                  value={localize(
                    "المقر الرئيسي - جمهورية مصر العربية",
                    "Head office — Egypt",
                  )}
                />
              </h3>
              {common.mapsUrl ? (
                <a className="contact-address-link" href={common.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <T value={common.address} />
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              ) : <p><T value={common.address} /></p>}
            </div>
            <div className="contact-card">
              <h3>
                <T
                  value={localize(
                    "الاتصال المباشر والدعم الفني",
                    "Direct support",
                  )}
                />
              </h3>
              <a dir="ltr" href={`tel:${common.internationalPhone}`}>
                +20 122 706 0667
              </a>
            </div>
          </Reveal>
          <Reveal>
            <ContactForm countryNames={countryNames} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
