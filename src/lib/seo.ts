import type { Metadata } from "next";
import { common, newsItems, projects, services, type Localized } from "@/lib/content";
import { workPhotos } from "@/lib/field-photos";
import { localizePath, type Language } from "@/lib/locale";
import { serviceDetails } from "@/lib/service-details";
import { resolveSiteUrl } from "@/lib/site-url";

export const siteConfig = {
  name: "Frey-M",
  fullName: "Frey-M Group",
  arabicName: "مجموعة فري إم",
  description:
    "مجموعة فري إم شركة مقاولات وهندسة مقرها بركة السبع بالمنوفية. استعرض مشروعاتنا في التشييد والتشطيبات وتجهيز المستشفيات والصيانة والتوريدات في مصر.",
  url: resolveSiteUrl(),
  email: common.email,
  phone: common.internationalPhone,
  facebookUrl: "https://www.facebook.com/share/1Ewn9vwsQX/",
  linkedInUrl: "https://www.linkedin.com/company/frey-m-company-group/",
} as const;

export const isIndexableDeployment =
  process.env.SITE_INDEXABLE !== "false" &&
  (!process.env.VERCEL_ENV || (process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXABLE === "true"));

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.url}/`).toString();
}

type PageSeo = {
  title: Localized;
  description: Localized;
  image: string;
};

const pages: Record<string, PageSeo> = {
  "/": {
    title: {
      ar: "شركة مقاولات وإنشاءات في المنوفية، مصر",
      en: "Frey-M Group | Construction Company in Menoufia, Egypt",
    },
    description: {
      ar: siteConfig.description,
      en: "Explore construction, interior finishing, hospital fit-out and maintenance projects by Frey-M Group, a contractor based in Berket El Sabaa, Menoufia, Egypt.",
    },
    image: "/images/field/foundation-site-a.webp",
  },
  "/about": {
    title: { ar: "عن مجموعة فري إم ومؤسسها د. محمد حجاج", en: "About Frey-M Group and Founder Dr. Mohamed Haggag" },
    description: {
      ar: "تعرّف على مجموعة فري إم للمقاولات في بركة السبع بالمنوفية، واقرأ كلمة د. محمد حجاج، المؤسس والرئيس التنفيذي، عن رؤية الشركة وأعمالها في مصر.",
      en: "Get to know Frey-M Group, a contractor based in Berket El Sabaa, Menoufia. Read a message from founder and CEO Dr. Mohamed Haggag about the company’s work in Egypt.",
    },
    image: "/images/field/building-exterior.webp",
  },
  "/contact": {
    title: { ar: "تواصل مع فري إم في بركة السبع، المنوفية", en: "Contact Our Berket El Sabaa Office in Menoufia" },
    description: {
      ar: "اعرف عنوان فري إم في شارع مسجد الأبرار ببركة السبع ومواعيد العمل، أو أرسل تفاصيل مشروعك لطلب استشارة أو عرض سعر.",
      en: "Find our office on Al Abrar Mosque Street in Berket El Sabaa, check opening hours or send your project details to Frey-M for a quote.",
    },
    image: "/images/illustrations/engineering-consultation.webp",
  },
  "/news": {
    title: {
      ar: "الأخبار والرؤى الهندسية",
      en: "Engineering News and Insights",
    },
    description: {
      ar: "أخبار المشروعات والرؤى الهندسية من مجموعة فري إم.",
      en: "Read Frey-M project updates and practical insights on construction quality, maintenance and facility operations.",
    },
    image: "/images/field/site-supervision.webp",
  },
  "/privacy": {
    title: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
    description: {
      ar: "كيفية التعامل مع البيانات التي ترسلها عبر موقع مجموعة فري إم.",
      en: "Learn how Frey-M handles information you send through its website contact form.",
    },
    image: "/images/brand/frey-m-logo-adaptive.png",
  },
  "/profile": {
    title: {
      ar: "سابقة الأعمال والقدرات الحالية",
      en: "Project Experience and Current Capabilities",
    },
    description: {
      ar: "استعرض سجل سابقة أعمال مجموعة فري إم في المقاولات والصيانة والتوريدات وإصلاح الأجهزة الطبية، وابحث حسب المحافظة أو جهة الإسناد.",
      en: "Browse Frey-M’s construction, maintenance, supply and medical equipment repair archive by governorate and contracting authority.",
    },
    image: workPhotos.roof.image,
  },
  "/projects": {
    title: {
      ar: "مشروعات فري إم الهندسية",
      en: "Engineering and Construction Projects",
    },
    description: {
      ar: "استعرض مشروعات مجموعة فري إم في التشييد والصيانة والتجهيزات الطبية والتوريدات للقطاعات الحكومية والمنشآت الحيوية في مصر.",
      en: "Explore Frey-M’s construction, maintenance and medical fit-out projects for public-sector and critical facilities in Egypt.",
    },
    image: "/images/field/demolition-site.webp",
  },
  "/projects/operating-rooms": {
    title: {
      ar: "تجهيز غرف العمليات والغازات الطبية",
      en: "Operating Room Fit-Out and Medical Gases",
    },
    description: {
      ar: "مشروع مجموعة فري إم لاستكمال وتأهيل غرف العمليات الكبرى وشبكات الغازات الطبية والأنظمة الكهروميكانيكية بمستشفى كفر الشيخ العام.",
      en: "See Frey-M’s operating room rehabilitation, medical gas network and electromechanical work at Kafr El Sheikh General Hospital.",
    },
    image: "/images/illustrations/operating-room.webp",
  },
  "/services": {
    title: {
      ar: "خدمات المقاولات والتشييد والصيانة",
      en: "Construction and Engineering Services",
    },
    description: {
      ar: "خدمات مجموعة فري إم في المقاولات والتشييد والصيانة والتجهيزات الطبية والتوريدات العمومية والتصميم الداخلي وتنسيق المواقع.",
      en: "Explore Frey-M’s construction, maintenance, medical fit-out, general supplies, interior design and landscaping services in Egypt.",
    },
    image: "/images/field/construction-crew.webp",
  },
  "/terms": {
    title: { ar: "الشروط والأحكام", en: "Terms of Use" },
    description: {
      ar: "شروط استخدام موقع مجموعة فري إم وإرسال طلبات التواصل.",
      en: "Read the terms for using the Frey-M website and submitting project enquiries.",
    },
    image: "/images/brand/frey-m-logo-adaptive.png",
  },
};

export function createPageMetadata(
  path: string,
  language: Language = "ar",
): Metadata {
  const [, section, slug] = path.split("/");
  const service =
    section === "services"
      ? services.find((item) => item.slug === slug)
      : undefined;
  const detail = service && serviceDetails[service.slug];
  const project =
    section === "projects"
      ? projects.find((item) => item.slug === slug)
      : undefined;
  const entries =
    section === "news" ? newsItems : section === "projects" ? projects : [];
  const page =
    pages[path] ??
    (service && detail ? { ...detail, image: service.image } : undefined) ??
    entries.find((entry) => entry.slug === slug);
  if (!page) return {};

  const title = page.title[language];
  const description =
    project && !pages[path]
      ? `${page.description[language]} ${language === "ar" ? "الموقع:" : "Location:"} ${project.location[language]}.`
      : page.description[language];
  const canonical = absoluteUrl(localizePath(path, language));
  const socialTitle =
    path === "/"
      ? language === "ar"
        ? `${title} | Frey-M`
        : title
      : `${title} | ${siteConfig.name}`;
  const image = absoluteUrl(
    page.image ?? "/images/brand/frey-m-logo-adaptive.png",
  );
  const arabicUrl = absoluteUrl(localizePath(path, "ar"));

  return {
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: arabicUrl,
        en: absoluteUrl(localizePath(path, "en")),
        "x-default": arabicUrl,
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      siteName: siteConfig.fullName,
      locale: language === "ar" ? "ar_EG" : "en_US",
      alternateLocale: language === "ar" ? "en_US" : "ar_EG",
      type: path.startsWith("/news/") ? "article" : "website",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: image, alt: title }],
    },
  };
}
