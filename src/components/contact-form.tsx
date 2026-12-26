"use client";

import { ChevronDown, Send } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { T, useLocalized, usePreferences } from "@/components/preferences";
import { common, localize, services } from "@/lib/content";
import { callingCodes, isValidContactEmail, normalizePhone } from "@/lib/contact-validation";

type Status = "idle" | "sending" | "sent" | "error" | "busy";
type ValidatedField = "phone" | "email";


export function ContactForm({ title = true, countryNames }: {
  title?: boolean;
  countryNames: Record<string, { ar: string; en: string }>;
}) {
  const { language } = usePreferences();
  const text = useLocalized();
  const [country, setCountry] = useState("EG");
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState({ phone: false, email: false });
  const errorId = useId();
  const serviceRef = useRef<HTMLSelectElement>(null);
  const submitting = useRef(false);
  const requestId = useRef<{ body: string; id: string } | null>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && serviceRef.current && services.some((service) => service.slug === requested)) {
      serviceRef.current.value = requested;
    }
  }, []);

  function checkField(field: ValidatedField, value: string) {
    setFieldErrors((previous) => ({ ...previous, [field]: field === "phone" ? !normalizePhone(value, country) : !isValidContactEmail(value) }));
  }

  function focusField(form: HTMLFormElement, field: ValidatedField) {
    const input = form.elements.namedItem(field);
    if (input instanceof HTMLInputElement) input.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const phone = normalizePhone(String(fields.phone ?? ""), country);
    const email = String(fields.email ?? "").trim();
    const errors = { phone: !phone, email: !isValidContactEmail(email) };
    setFieldErrors(errors);
    if (!phone || errors.email) {
      setStatus("idle");
      focusField(form, errors.phone ? "phone" : "email");
      return;
    }
    fields.phone = phone;
    fields.email = email;
    fields.language = language;
    const body = JSON.stringify(fields);
    submitting.current = true;
    setStatus("sending");

    try {
      if (requestId.current?.body !== body) {
        requestId.current = { body, id: crypto.randomUUID() };
      }
      const response = await fetch(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, requestId: requestId.current.id }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (response.status === 429) {
        setStatus("busy");
      } else if (response.ok && result.ok === true) {
        form.reset();
        setCountry("EG");
        requestId.current = null;
        setFieldErrors({ phone: false, email: false });
        setStatus("sent");
      } else if (response.status === 400 && (result.field === "phone" || result.field === "email")) {
        const field: ValidatedField = result.field;
        setFieldErrors((previous) => ({ ...previous, [field]: true }));
        setStatus("idle");
        focusField(form, field);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form id="contact-form" className="contact-form" onSubmit={submit} aria-busy={status === "sending"}>
      {title && <h2><T value={localize("طلب استشارة هندسية", "Request an engineering consultation")} /></h2>}
      <label><span><T value={localize("الاسم بالكامل", "Full name")} /></span><input name="name" autoComplete="name" required maxLength={100} placeholder={text(localize("أدخل اسمك", "Enter your name"))} /></label>
      <div className="phone-row" dir="ltr">
        <label>
          <span>{text(localize("كود الدولة", "Country code"))}</span>
          <select name="country" autoComplete="country" value={country} onChange={(event) => {
            setCountry(event.currentTarget.value);
            setFieldErrors(previous => ({ ...previous, phone: false }));
          }}>
            {Object.entries(callingCodes).map(([iso, code]) => (
              <option key={iso} value={iso}>+{code} · {countryNames[iso][language]}</option>
            ))}
          </select>
        </label>
        <label>
          <span><T value={localize("رقم الهاتف", "Phone number")} /></span>
          <input name="phone" type="tel" dir="ltr" inputMode="tel" autoComplete="tel-national" required maxLength={40} placeholder={country === "EG" ? "010 1234 5678" : text(localize("الرقم المحلي", "Local number"))}
            aria-invalid={fieldErrors.phone || undefined} aria-describedby={fieldErrors.phone ? `${errorId}-phone` : undefined}
            onBlur={(event) => { if (event.currentTarget.value.trim()) checkField("phone", event.currentTarget.value); }}
            onChange={(event) => { if (fieldErrors.phone) checkField("phone", event.currentTarget.value); }}
            onInvalid={(event) => checkField("phone", event.currentTarget.value)} />
          {fieldErrors.phone && <span id={`${errorId}-phone`} className="contact-field-error" role="alert"><T value={localize("أدخل رقم هاتف صحيحًا للدولة المختارة.", "Enter a valid phone number for the selected country.")} /></span>}
        </label>
      </div>
      <label>
        <span><T value={localize("البريد الإلكتروني", "Email address")} /></span>
        <input name="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} placeholder="example@domain.com"
          aria-invalid={fieldErrors.email || undefined} aria-describedby={fieldErrors.email ? `${errorId}-email` : undefined}
          onBlur={(event) => { if (event.currentTarget.value.trim()) checkField("email", event.currentTarget.value); }}
          onChange={(event) => { if (fieldErrors.email) checkField("email", event.currentTarget.value); }}
          onInvalid={(event) => checkField("email", event.currentTarget.value)} />
        {fieldErrors.email && <span id={`${errorId}-email`} className="contact-field-error" role="alert"><T value={localize("أدخل بريدًا إلكترونيًا صحيحًا مثل example@domain.com.", "Enter a valid email address, such as example@domain.com.")} /></span>}
      </label>
      <label>
        <span><T value={localize("نوع الخدمة المطلوبة", "Required service")} /></span>
        <span className="contact-service-select">
          <select ref={serviceRef} name="service" defaultValue="construction">
            {services.map((service) => <option key={service.slug} value={service.slug}>{text(service.title)}</option>)}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </span>
      </label>
      <label className="contact-form-details"><span><T value={localize("تفاصيل المشروع أو الاستفسار", "Project details")} /></span><textarea name="details" required maxLength={4000} placeholder={text(localize("كيف يمكننا مساعدتكم؟", "How can we help?"))} /></label>
      <div className="contact-trap" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" aria-label="Website" /></div>
      <button className="button button-primary form-submit" type="submit" disabled={status === "sending"}>
        <T value={status === "sending" ? localize("جارٍ الإرسال…", "Sending…") : localize("إرسال الطلب الآن", "Send request")} /><Send size={18} />
      </button>
      {status === "sent" && <p className="form-success" role="status"><T value={localize("شكرًا لك. تم إرسال طلبك وسيتواصل معك فريقنا قريبًا.", "Thank you. Your request was sent and our team will contact you shortly.")} /></p>}
      {(status === "error" || status === "busy") && (
        <p className="form-error" role="alert">
          <T value={status === "busy"
            ? localize("الموقع يستقبل طلبات كثيرة الآن. جرّب مرة أخرى بعد قليل أو راسلنا على", "We’re receiving too many requests. Try again shortly or email us at")
            : localize("تعذّر إرسال الطلب. حاول مرة أخرى أو راسلنا على", "We couldn’t send your request. Try again or email us at")} />
          {" "}<a href={`mailto:${common.email}`}>{common.email}</a>
        </p>
      )}
    </form>
  );
}
