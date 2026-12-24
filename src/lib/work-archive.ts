import records from "./data/work-records.json";
import translations from "./data/work-record-labels.json";
import type { Language } from "./locale";

export const workCategories = {
  maintenance: { ar: "أعمال الصيانة والتشغيل", en: "Maintenance and operations" },
  construction: { ar: "التطوير والمقاولات", en: "Development and construction" },
  electromechanical: { ar: "الكهروميكانيك وأنظمة الحريق", en: "Electromechanical and fire systems" },
  supply: { ar: "التوريدات وقطع الغيار", en: "Supplies and spare parts" },
  medical: { ar: "إصلاح الأجهزة الطبية", en: "Medical equipment repair" },
};

export type WorkCategory = keyof typeof workCategories;
type WorkTextField = keyof typeof translations;

export type WorkRecord = Record<WorkTextField, string> & {
  id: number;
  category: WorkCategory;
  from?: string;
  to?: string;
};

// IDs follow the numbering of the supplied PDF, including repeated line items.
export const workRecords = records as WorkRecord[];
const englishLabels: Record<WorkTextField, Record<string, string>> = translations;

export function workLabel(field: WorkTextField, value: string, language: Language) {
  return language === "en" ? englishLabels[field][value] ?? value : value;
}

export function normalizeWorkQuery(value: string) {
  return value.toLowerCase().normalize("NFKD")
    .replace(/[\p{M}\u0640]/gu, "")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩۰-۹]/g, (digit) => String((digit.charCodeAt(0) & 15)))
    .trim();
}
