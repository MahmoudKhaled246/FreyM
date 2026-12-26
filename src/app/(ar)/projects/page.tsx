import { LocalizedImage } from "@/components/localized-image";
import { ProjectsGrid } from "@/components/projects-grid";
import { CTA, PageHero } from "@/components/ui";
import { T } from "@/components/preferences";
import { localize } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/projects");

const fieldPhotos = [
  { image: "/images/projects/medical.jpg", caption: localize("تجهيز الغرف الطبية", "Medical room fit-outs") },
  { image: "/images/projects/roof.jpg", caption: localize("عزل أسطح المباني", "Roof waterproofing") },
  { image: "/images/projects/flooring.jpg", caption: localize("أعمال الأرضيات الداخلية", "Interior flooring") },
  { image: "/images/projects/stairs.jpg", caption: localize("تشطيب السلالم والمداخل", "Staircase and entrance finishes") },
  { image: "/images/projects/concrete.jpg", caption: localize("تجهيز مواد البناء وخلط الخرسانة", "Preparing materials and mixing concrete") },
  { image: "/images/projects/pump.jpg", caption: localize("معدات ضخ الخرسانة بالموقع", "Concrete pumping equipment") },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image="/images/field/demolition-site.webp"
        eyebrow={localize("سجل الإنجازات الهندسية", "Engineering achievements")}
        className="projects-hero"
        title={localize("مشروعاتنا", "Our projects")}
        body={localize(
          "مشروعات الإنشاء والصيانة والتجهيزات الطبية التي نعمل عليها الآن، ونماذج مما نفذناه.",
          "Our current construction, maintenance and medical fit-out projects, alongside selected completed work.",
        )}
      />
      <section className="section">
        <div className="container">
          <ProjectsGrid />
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
                    alt={photo.caption}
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
