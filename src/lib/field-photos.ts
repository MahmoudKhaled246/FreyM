import type { Localized } from "@/lib/content";

export const workPhotos = {
  medicalFitout: {
    image: "/images/field/medical-room-fitout.webp",
    imageAlt: { ar: "غرفة طبية مجهزة بإضاءة جراحية وتمديدات حائطية", en: "Fitted medical room with surgical lighting and wall-mounted services" },
  },
  operatingRoomInstallation: {
    image: "/images/field/operating-room-installation.webp",
    imageAlt: { ar: "أعمال تجهيز وتشطيب غرفة عمليات", en: "Operating room installation and fit-out in progress" },
  },
  generator: {
    image: "/images/field/diesel-generator-installation.webp",
    imageAlt: { ar: "مولد كهرباء داخل غلاف حماية بجوار مبنى", en: "Enclosed standby generator installed beside a building" },
  },
  flooring: {
    image: "/images/field/interior-flooring-installation.webp",
    imageAlt: { ar: "فنيان يعملان على تجهيز الأرضية ضمن أعمال التشطيب", en: "Two technicians preparing flooring during interior finishing" },
  },
  roof: {
    image: "/images/field/roof-waterproofing.webp",
    imageAlt: { ar: "تنفيذ طبقة العزل على سطح مبنى", en: "Roof waterproofing work on a building" },
  },
  stairwell: {
    image: "/images/field/interior-stairwell-finishes.webp",
    imageAlt: { ar: "تشطيبات السلالم والمدخل الداخلي", en: "Finished stairs and interior entrance" },
  },
  school: {
    image: "/images/field/sarewa-school-site.webp",
    imageAlt: { ar: "لوحة تعريف مشروع إحلال وصيانة مدرسة ابتدائية", en: "Site sign for a primary school replacement and maintenance project" },
  },
} satisfies Record<string, { image: string; imageAlt: Localized }>;
