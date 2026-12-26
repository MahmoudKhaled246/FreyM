import { LocalizedImage } from "@/components/localized-image";
import { LocalizedLink } from "@/components/localized-link";
import { T } from "@/components/preferences";
import { localize, type Localized } from "@/lib/content";
import { workRecords } from "@/lib/work-archive";
import "./projects.css";

const construction = [
  {
    image: "/images/projects/sabaya.jpg",
    position: "50% 70%",
    title: localize("إنشاء مدرسة السبايعة الابتدائية", "Al-Sabaya Primary School"),
    location: localize("بلطيم، كفر الشيخ", "Baltim, Kafr El Sheikh"),
    scope: localize("إنشاء مبنى المدرسة.", "Construction of a new school building."),
  },
  {
    image: "/images/projects/sarewa.jpg",
    position: "50% 72%",
    title: localize("إحلال كلي وصيانة مدرسة سيريوة", "Sarewa School"),
    location: localize("بيلا، كفر الشيخ", "Biyala, Kafr El Sheikh"),
    scope: localize("إعادة بناء المدرسة بالكامل مع أعمال الصيانة.", "Full replacement and maintenance of the school."),
  },
  {
    image: "/images/projects/martyrs.jpg",
    position: "60% 40%",
    title: localize("إحلال جزئي وصيانة مدرسة مجمع الشهداء", "Al-Shuhada School Complex"),
    location: localize("بيلا، كفر الشيخ", "Biyala, Kafr El Sheikh"),
    scope: localize("إعادة بناء جزء من المدرسة مع أعمال الصيانة.", "Partial replacement and maintenance of the school."),
  },
  {
    image: "/images/projects/tanta.jpg",
    position: "50% 60%",
    title: localize("تطوير مستشفى الصدر الجديد", "New Chest Hospital renovations"),
    location: localize("جامعة طنطا، الغربية", "Tanta University, Gharbia"),
    scope: localize("صيانة وترميم ورفع كفاءة البدروم وبعض العنابر والغرف.", "Restoration and upgrades to the basement and selected wards and rooms."),
  },
];

const maintenance = [
  {
    image: "/images/projects/hospitals.jpg",
    position: "50% 72%",
    title: localize("تشغيل وصيانة مستشفيات كفر الشيخ", "Hospital operations and maintenance"),
    location: localize("مديرية الشئون الصحية بكفر الشيخ", "Kafr El Sheikh Health Directorate"),
    scope: localize("تشغيل وصيانة الأنظمة غير الطبية (الكهروميكانيك).", "Operation and maintenance of non-medical electromechanical systems."),
  },
  {
    image: "/images/projects/institutes.jpg",
    position: "50% 40%",
    title: localize("صيانة 14 معهدًا", "Maintenance of 14 institutes"),
    location: localize("على مستوى الجمهورية", "Across Egypt"),
    scope: localize("صيانة المباني والمرافق وأنظمة التشغيل الكهروميكانيكية، دون قطع الغيار.", "Building, facility and electromechanical system maintenance, excluding spare parts."),
  },
  {
    image: "/images/projects/veterinary.jpg",
    position: "50% 50%",
    title: localize("صيانة مباني مديرية الطب البيطري", "Veterinary Directorate buildings"),
    location: localize("مركز كفر الشيخ", "Kafr El Sheikh District"),
    scope: localize("مبنى الإدارات ومبنى المجازر.", "Maintenance of the administration and slaughterhouse buildings."),
  },
  {
    image: "/images/projects/shebin.jpg",
    position: "50% 55%",
    title: localize("صيانة الأجهزة الطبية", "Medical equipment maintenance"),
    location: localize("مستشفى شبين الكوم التعليمي، المنوفية", "Shebin El Kom Teaching Hospital, Menoufia"),
    scope: localize("صيانة الأجهزة الطبية بالمستشفى.", "Servicing the hospital’s medical devices."),
  },
];

const completed = [
  {
    image: "/images/projects/theatres.jpg",
    position: "50% 50%",
    title: localize("تطوير 12 غرفة عمليات", "12 operating rooms refurbished"),
    location: localize("مستشفى كفر الشيخ العام", "Kafr El Sheikh General Hospital"),
    scope: localize("مع تطوير قسم الاستقبال والقسم الداخلي بالدور الأول العلوي.", "Upgrades also covered reception and the first-floor inpatient department."),
  },
  {
    image: "/images/projects/generators.jpg",
    position: "50% 50%",
    title: localize("توريد وتركيب 104 مولدات كهربائية", "104 generators supplied and installed"),
    location: localize("البحيرة وكفر الشيخ", "Beheira and Kafr El Sheikh"),
    scope: localize("100 مولد هوندا للبحيرة، و4 مولدات لمنشآت صحية بكفر الشيخ.", "100 Honda generators for Beheira and four units for health facilities in Kafr El Sheikh."),
  },
  {
    image: "/images/projects/refrigerators.jpg",
    position: "50% 50%",
    title: localize("توريد 110 ثلاجات بنك دم", "110 blood bank refrigerators supplied"),
    location: localize("أسيوط والبحيرة وكفر الشيخ", "Assiut, Beheira and Kafr El Sheikh"),
    scope: localize("50 ثلاجة لأسيوط، و50 للبحيرة، و10 لكفر الشيخ.", "50 units each for Assiut and Beheira and 10 for Kafr El Sheikh."),
    illustrative: true,
  },
  {
    image: "/images/projects/autoclaves.jpg",
    position: "50% 50%",
    title: localize("إصلاح أجهزة الأوتوكلاف", "Autoclave repairs"),
    location: localize("مستشفيات وإدارات صحية بكفر الشيخ", "Kafr El Sheikh hospitals and health departments"),
    scope: localize("31 إصلاحًا لأجهزة التعقيم بموديلات مختلفة.", "31 repairs across several sterilizer models."),
    illustrative: true,
  },
];

type Entry = (typeof construction)[number] & { illustrative?: boolean };

function Row({ items, heading, current = true }: {
  items: Entry[];
  heading: string;
  current?: boolean;
}) {
  const Heading = current ? "h4" : "h3";
  return (
    <div className="portfolio-grid" role="region" aria-labelledby={heading} tabIndex={0}>
      {items.map(item => (
        <article className="project-card" key={item.image}>
          <div className="card-image">
            <LocalizedImage src={item.image} alt={localize("", "")} fill
              sizes="(max-width: 760px) 80vw, (max-width: 1100px) 50vw, 25vw"
              style={{ objectPosition: item.position }} />
            {item.illustrative && <span className="portfolio-ill"><T value={localize("صورة توضيحية", "Illustrative image")} /></span>}
          </div>
          <div className="project-card-body">
            {current && <p className="portfolio-now"><T value={localize("جارٍ العمل", "In progress")} /></p>}
            <Heading><T value={item.title} /></Heading>
            <p className="portfolio-loc"><T value={item.location} /></p>
            <p><T value={item.scope} /></p>
          </div>
        </article>
      ))}
    </div>
  );
}

const groups: { id: string; label: Localized; items: Entry[] }[] = [
  { id: "construction", label: localize("إنشاء وتطوير", "Construction and development"), items: construction },
  { id: "maintenance", label: localize("صيانة وتشغيل", "Maintenance and operations"), items: maintenance },
];

export function ProjectsGrid() {
  const count = construction.length + maintenance.length;
  return (
    <div className="portfolio">
      <section id="current">
        <h2><T value={localize("مشروعات نعمل عليها الآن", "Current projects")} /></h2>
        <p className="portfolio-sub"><T value={localize(
          `${count} مشروعات جارية في الإنشاء والتطوير والصيانة.`,
          `${count} ongoing construction, renovation and maintenance projects.`,
        )} /></p>
        {groups.map(({ id, label, items }) => (
          <div key={id} id={id}>
            <h3 className="portfolio-g" id={id + "-heading"}><T value={label} /></h3>
            <Row items={items} heading={id + "-heading"} />
          </div>
        ))}
      </section>
      <section id="done" className="portfolio-completed">
        <h2 id="completed-heading"><T value={localize("من أعمالنا المنفذة", "Selected completed projects")} /></h2>
        <Row items={completed} heading="completed-heading" current={false} />
        <LocalizedLink className="button button-secondary portfolio-all" href="/profile#previous">
          <T value={localize(`سجل الأعمال الكامل (${workRecords.length} بندًا)`, `Full work archive (${workRecords.length} entries)`)} />
        </LocalizedLink>
      </section>
    </div>
  );
}
