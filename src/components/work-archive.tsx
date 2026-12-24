"use client";

import { ChevronDown, Download, Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { usePreferences } from "@/components/preferences";
import { TextLink } from "@/components/ui";
import type { Language } from "@/lib/locale";
import { normalizeWorkQuery, workCategories, workLabel, workRecords, type WorkCategory, type WorkRecord } from "@/lib/work-archive";
import styles from "./work-archive.module.css";

const copy = {
  ar: {
    entries: "بنود الأعمال", governorates: "المحافظات", clients: "جهات الإسناد",
    categoryFilter: "نوع العمل", all: "كل الأعمال", search: "ابحث في سابقة الأعمال",
    placeholder: "مستشفى دسوق، مولد أو أوتوكلاف", governorate: "المحافظة",
    client: "جهة الإسناد", allGovernorates: "كل المحافظات", allClients: "كل الجهات",
    reset: "مسح الفلاتر", download: "تحميل سابقة الأعمال (PDF)",
    site: "جهة التنفيذ", matching: "البنود المطابقة", empty: "لا توجد أعمال مطابقة للبحث الحالي.",
    previous: "السابق", next: "التالي", page: "صفحة", of: "من", photos: "شاهد صور مشروعاتنا",
    showEntries: "عرض البنود", multipleSites: "جهات التنفيذ", multipleGovernorates: "المحافظات",
  },
  en: {
    entries: "Work entries", governorates: "Governorates", clients: "Contracting authorities",
    categoryFilter: "Work category", all: "All work", search: "Search the work archive",
    placeholder: "Hospital, generator or autoclave", governorate: "Governorate",
    client: "Contracting authority", allGovernorates: "All governorates", allClients: "All authorities",
    reset: "Clear filters", download: "Download work profile (PDF)",
    site: "Site / facility", matching: "Matching entries", empty: "No work entries match your search.",
    previous: "Previous", next: "Next", page: "Page", of: "of", photos: "View project photos",
    showEntries: "View entries", multipleSites: "Sites / facilities", multipleGovernorates: "Governorates",
  },
};

const entriesPerPage = 10;
const categories = Object.keys(workCategories) as WorkCategory[];
const governorates = [...new Set(workRecords.map((record) => record.governorate))];
const clients = [...new Set(workRecords.map((record) => record.client))];
const categoryCounts = new Map(categories.map((category) => [category, workRecords.filter((record) => record.category === category).length]));
const searchableRecords = workRecords.map((record) => ({
  record,
  text: normalizeWorkQuery([
    record.id, record.from, record.to,
    workCategories[record.category].ar, workCategories[record.category].en,
    ...(["work", "site", "client", "governorate"] as const).flatMap((field) => [record[field], workLabel(field, record[field], "en")]),
  ].join(" ")),
}));

const numbers = {
  ar: new Intl.NumberFormat("ar-EG"),
  en: new Intl.NumberFormat("en-GB"),
};
const dates = {
  ar: new Intl.DateTimeFormat("ar-EG", { dateStyle: "medium", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }),
};

function WorkDates({ record, language }: { record: WorkRecord; language: Language }) {
  if (!record.from || !record.to) return null;
  const formatter = dates[language];
  return (
    <span className={styles.date}>
      <bdi><time dateTime={record.from}>{formatter.format(new Date(record.from))}</time></bdi>
      {" – "}
      <bdi><time dateTime={record.to}>{formatter.format(new Date(record.to))}</time></bdi>
    </span>
  );
}

function WorkRecordGroup({ records, language }: { records: WorkRecord[]; language: Language }) {
  const [record] = records;
  const text = copy[language];
  const count = numbers[language];
  const title = workLabel("work", record.work, language);
  const sites = new Set(records.map((entry) => entry.site));
  const locations = new Set(records.map((entry) => entry.governorate));
  const grouped = records.length > 1;
  const summary = `${text.showEntries} (${count.format(records.length)})`;

  return (
    <li className={styles.record}>
      <article className={styles.recordRow}>
        <div className={styles.recordTitle}>
          <p className={styles.recordCategory}>
            {workCategories[record.category][language]}
            {!grouped && <> · <bdi>#{count.format(record.id)}</bdi></>}
          </p>
          <h3>{title}</h3>
          {!grouped && <WorkDates record={record} language={language} />}
        </div>
        <dl className={styles.metadata}>
          <div>
            <dt>{text.site}</dt>
            <dd>{sites.size === 1 ? workLabel("site", record.site, language) : `${count.format(sites.size)} · ${text.multipleSites}`}</dd>
          </div>
          <div>
            <dt>{text.client}</dt>
            <dd>{workLabel("client", record.client, language)}</dd>
          </div>
          <div>
            <dt>{text.governorate}</dt>
            <dd>{locations.size === 1 ? workLabel("governorate", record.governorate, language) : `${count.format(locations.size)} · ${text.multipleGovernorates}`}</dd>
          </div>
        </dl>
      </article>
      {grouped && (
        <details className={styles.disclosure}>
          <summary aria-label={`${summary} · ${title}`}>
            <ChevronDown size={16} aria-hidden="true" />
            {summary}
          </summary>
          <ul className={styles.detailsList}>
            {records.map((entry) => (
              <li key={entry.id}>
                <bdi className={styles.recordNumber}>#{count.format(entry.id)}</bdi>
                <div>
                  <strong>{workLabel("site", entry.site, language)}</strong>
                  <span>{workLabel("governorate", entry.governorate, language)}</span>
                </div>
                <WorkDates record={entry} language={language} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}

export function WorkArchive() {
  const { language } = usePreferences();
  const text = copy[language];
  const count = numbers[language];
  const [category, setCategory] = useState<WorkCategory | "">("");
  const [query, setQuery] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [client, setClient] = useState("");
  const [page, setPage] = useState(1);
  const results = useRef<HTMLParagraphElement>(null);

  const { groups, total } = useMemo(() => {
    const terms = normalizeWorkQuery(query).split(/\s+/).filter(Boolean);
    const grouped = new Map<string, WorkRecord[]>();
    let total = 0;

    for (const entry of searchableRecords) {
      const { record } = entry;
      if (category && record.category !== category) continue;
      if (governorate && record.governorate !== governorate) continue;
      if (client && record.client !== client) continue;
      if (!terms.every((term) => entry.text.includes(term))) continue;
      total += 1;

      const key = JSON.stringify([record.category, record.work, record.client]);
      const group = grouped.get(key);
      if (group) group.push(record);
      else grouped.set(key, [record]);
    }

    return { groups: [...grouped.values()], total };
  }, [category, query, governorate, client]);

  const hasFilters = Boolean(category || query || governorate || client);
  const pageCount = Math.ceil(groups.length / entriesPerPage);
  const visibleGroups = groups.slice((page - 1) * entriesPerPage, page * entriesPerPage);

  function resetFilters() {
    setCategory("");
    setQuery("");
    setGovernorate("");
    setClient("");
    setPage(1);
  }

  function changePage(nextPage: number) {
    setPage(nextPage);
    results.current?.focus();
  }

  return (
    <div className={styles.archive}>
      <dl className={styles.overview}>
        {([[text.entries, workRecords.length], [text.governorates, governorates.length], [text.clients, clients.length]] as const).map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{count.format(value)}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.filters}>
        <div className={styles.fields}>
          <label>
            <span>{text.search}</span>
            <span className={styles.searchField}>
              <Search size={18} aria-hidden="true" />
              <input type="search" dir="auto" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={text.placeholder} />
            </span>
          </label>
          <label>
            <span>{text.governorate}</span>
            <select value={governorate} onChange={(event) => { setGovernorate(event.target.value); setPage(1); }}>
              <option value="">{text.allGovernorates}</option>
              {governorates.map((value) => <option value={value} key={value}>{workLabel("governorate", value, language)}</option>)}
            </select>
          </label>
          <label>
            <span>{text.client}</span>
            <select value={client} onChange={(event) => { setClient(event.target.value); setPage(1); }}>
              <option value="">{text.allClients}</option>
              {clients.map((value) => <option value={value} key={value}>{workLabel("client", value, language)}</option>)}
            </select>
          </label>
        </div>
        <div role="group" aria-label={text.categoryFilter} className={styles.categories}>
          {(["", ...categories] as const).map((key) => (
            <button type="button" key={key} aria-pressed={category === key} onClick={() => { setCategory(key); setPage(1); }}>
              {key ? workCategories[key][language] : text.all}
              <bdi>{count.format(key ? categoryCounts.get(key) ?? 0 : workRecords.length)}</bdi>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.resultsBar}>
        <p ref={results} tabIndex={-1} role="status" className={styles.results}>
          {text.matching} <strong>{count.format(total)}</strong>
        </p>
        {hasFilters && <button type="button" className={styles.reset} onClick={resetFilters}>{text.reset}</button>}
        <a className={`button button-secondary ${styles.download}`} href="/documents/frey-m-works.pdf" download>
          <Download size={17} aria-hidden="true" />{text.download}
        </a>
      </div>

      {visibleGroups.length ? (
        <ul className={styles.records}>
          {visibleGroups.map((records) => <WorkRecordGroup key={records[0].id} records={records} language={language} />)}
        </ul>
      ) : <p className={styles.empty}>{text.empty}</p>}

      <div className={styles.footer}>
        {pageCount > 1 && (
          <div className={styles.pagination} role="group" aria-label={text.page}>
            <button type="button" disabled={page === 1} onClick={() => changePage(page - 1)}>{text.previous}</button>
            <span>{text.page} {count.format(page)} {text.of} {count.format(pageCount)}</span>
            <button type="button" disabled={page === pageCount} onClick={() => changePage(page + 1)}>{text.next}</button>
          </div>
        )}
        <TextLink href="/projects#field-gallery-title">{text.photos}</TextLink>
      </div>
    </div>
  );
}
