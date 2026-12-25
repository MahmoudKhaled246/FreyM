import { LocalizedImage } from "@/components/localized-image";
import { ProjectsGrid } from "@/components/projects-grid";
import { CTA, PageHero, TextLink } from "@/components/ui";
import { T } from "@/components/preferences";
import { localize } from "@/lib/content";
import { workPhotos } from "@/lib/field-photos";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/projects");

const fieldPhotos = [
  { ...workPhotos.medicalFitout, caption: localize("تجهيز الغرف الطبية", "Medical room fit-outs") },
  { ...workPhotos.operatingRoomInstallation, caption: localize("تشطيبات غرف العمليات", "Operating theatre finishes") },
  { ...workPhotos.generator, caption: localize("تركيب مولدات الطاقة الاحتياطية", "Standby generator installation") },
  { ...workPhotos.flooring, caption: localize("أعمال الأرضيات الداخلية", "Interior flooring") },
  { ...workPhotos.roof, caption: localize("عزل أسطح المباني", "Roof waterproofing") },
  { ...workPhotos.stairwell, caption: localize("تشطيب السلالم والمداخل", "Staircase and entrance finishes") },
  { ...workPhotos.school, caption: localize("إحلال وصيانة مدرسة سروة الابتدائية الجديدة", "Sarewa primary school replacement and maintenance") },
  {
    image: "/images/field/elevator-team.webp",
    imageAlt: localize("فريق العمل يتابع أعمالًا داخل منشأة", "Team visiting a facility"),
    caption: localize("متابعة أعمال المصاعد", "Lift works supervision"),
  },
  {
    image: "/images/field/electrical-team.webp",
    imageAlt: localize("فريق فني يفحص لوحة كهربائية", "Technicians inspecting an electrical panel"),
    caption: localize("الفحص الفني للوحات الكهرباء", "Electrical panel inspections"),
  },
  {
    image: "/images/field/electrical-maintenance.webp",
    imageAlt: localize("فني ينفذ أعمال صيانة كهربائية", "Technician carrying out electrical maintenance"),
    caption: localize("صيانة لوحات التوزيع الكهربائية", "Distribution panel maintenance"),
  },
  {
    image: "/images/field/site-supervision.webp",
    imageAlt: localize("متابعة الأعمال الإنشائية بالموقع", "Construction site supervision"),
    caption: localize("الإشراف على الأعمال الإنشائية", "Construction supervision"),
  },
  {
    image: "/images/field/demolition-site.webp",
    imageAlt: localize("أعمال إزالة وتجهيز الموقع", "Site clearance and preparation"),
    caption: localize("أعمال الإزالة وتجهيز الموقع", "Demolition and site preparation"),
  },
  {
    image: "/images/field/structural-site.webp",
    imageAlt: localize("أعمال تجهيز الهيكل الإنشائي", "Structural work in progress"),
    caption: localize("تجهيز الهياكل الخرسانية", "Concrete frame preparation"),
  },
  {
    image: "/images/field/construction-crew.webp",
    imageAlt: localize("فريق الموقع أثناء تنفيذ الأعمال", "Site crew at work"),
    caption: localize("تنسيق الأعمال الميدانية", "Site coordination"),
  },
  {
    image: "/images/field/foundation-site-a.webp",
    imageAlt: localize("متابعة أعمال الأساسات", "Foundation work supervision"),
    caption: localize("الإشراف على تنفيذ الأساسات", "Foundation supervision"),
  },
  {
    image: "/images/field/foundation-site-b.webp",
    imageAlt: localize("تجهيزات الأساسات بالموقع", "Foundation preparations on site"),
    caption: localize("تجهيز القواعد الخرسانية", "Concrete footing preparation"),
  },
  {
    image: "/images/field/structural-crew-a.webp",
    imageAlt: localize("تنفيذ الشدات الخشبية", "Timber formwork installation"),
    caption: localize("تنفيذ الشدات الخشبية", "Timber formwork installation"),
  },
  {
    image: "/images/field/structural-crew-b.webp",
    imageAlt: localize("فريق الإنشاءات أثناء العمل", "Construction team at work"),
    caption: localize("أعمال النجارة المسلحة", "Structural formwork"),
  },
  {
    image: "/images/field/structural-crew-c.webp",
    imageAlt: localize("متابعة تنفيذ الأعمال الإنشائية", "Structural work supervision"),
    caption: localize("الإشراف على أعمال الشدات", "Formwork supervision"),
  },
  {
    image: "/images/field/site-structure.webp",
    imageAlt: localize("أعمال إنشائية جارية بالموقع", "Structural work underway"),
    caption: localize("تنفيذ الهيكل الخرساني", "Concrete frame construction"),
  },
  {
    image: "/images/field/building-exterior.webp",
    imageAlt: localize("أعمال الموقع حول مبنى قائم", "Work around an existing building"),
    caption: localize("تجهيز محيط المباني القائمة", "Site works around existing buildings"),
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image="/images/field/demolition-site.webp"
        eyebrow={localize("سجل الإنجازات الهندسية", "Engineering achievements")}
        title={localize("مشروعات مجموعة فري إم", "Frey-M Group projects")}
        body={localize(
          "نستعرض هنا نخبة من أعمالنا في مجالات التشييد، الصيانة، والديكور والتوريدات التي تم تنفيذها لصالح كبرى المؤسسات الحكومية والقطاعات الحيوية.",
          "Selected construction, maintenance, fit-out and supply work delivered for public institutions and essential sectors.",
        )}
      />
      <section className="section">
        <div className="container">
          <ProjectsGrid />
          <div className="mt-6">
            <TextLink href="/profile#previous">
              <T value={localize("استعرض سجل سابقة الأعمال الكامل", "Browse the complete work archive")} />
            </TextLink>
          </div>
        </div>
      </section>
      <section className="section section-muted" aria-labelledby="field-gallery-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="field-gallery-title">
              <T value={localize("لقطات من مواقع العمل", "From our work sites")} />
            </h2>
            <p>
              <T value={localize(
                "صور حقيقية من فرقنا ومواقع العمل والأعمال الفنية والإنشائية.",
                "Real snapshots of our teams, site visits, and technical and construction work.",
              )} />
            </p>
          </div>
          <div className="field-gallery-grid">
            {fieldPhotos.map((photo, index) => (
              <figure className="field-gallery-card" key={photo.image}>
                <div className="field-gallery-image">
                  <LocalizedImage
                    src={photo.image}
                    alt={photo.imageAlt}
                    fill
                    quality={90}
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <figcaption><T value={photo.caption} /></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CTA
        title={localize(
          "هل لديك مشروع قادم يحتاج للخبرة؟",
          "Does your next project need proven expertise?",
        )}
        body={localize(
          "سواء كان في التشييد أو الصيانة أو التجهيزات، نحن نوفر الحلول الهندسية المتكاملة التي تضمن النجاح.",
          "From construction and maintenance to specialist fit-outs, we provide the integrated engineering path to success.",
        )}
      />
    </>
  );
}
