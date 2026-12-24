import type { Language } from "@/lib/locale";

export const CONTACT_LOGO_CID = "frey-m-logo@website";

type ContactEmailData = {
  name: string;
  email: string;
  phone: string;
  details: string;
  service: { ar: string; en: string };
  receivedAt: Date;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]!);
}

function mailto(email: string) {
  // Encode the address so a submitted value cannot add mailto parameters.
  return escapeHtml(`mailto:${encodeURIComponent(Buffer.from(email).toString("utf8")).replace(/%40/g, "@")}`);
}

function renderContactLogo(includeLogo: boolean) {
  return includeLogo
    ? `<img src="cid:${CONTACT_LOGO_CID}" alt="Frey-M Company Group" width="88" height="88" style="display:block;margin:0 auto;width:88px;height:88px;border:0;color:#ffffff;font-size:13px;">`
    : `<strong dir="ltr" style="display:block;color:#ffffff;font-size:26px;letter-spacing:2px;">FREY-M</strong><span dir="ltr" style="display:block;color:#d4a84f;font-size:12px;letter-spacing:1px;">COMPANY GROUP</span>`;
}

export function buildContactEmail(data: ContactEmailData, includeLogo: boolean) {
  const receivedAt = new Intl.DateTimeFormat("ar-EG", {
    timeZone: "Africa/Cairo",
    dateStyle: "long",
    timeStyle: "short",
  }).format(data.receivedAt);

  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const phone = escapeHtml(data.phone);
  const details = escapeHtml(data.details).replace(/\r\n|\r|\n/g, "<br>");
  const emailLink = mailto(data.email);

  const text = [
    "FREY-M COMPANY GROUP | طلب تواصل جديد",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Service: ${data.service.ar} / ${data.service.en}`,
    `Received: ${receivedAt} (Cairo time)`,
    "",
    data.details,
    "",
    "للرد على العميل، استخدم Reply في برنامج البريد.",
  ].join("\n");

  // Tables and inline styles keep the message readable in email clients, not
  // only browsers. All contact fields are escaped before entering the markup.
  const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>طلب تواصل جديد | Frey-M</title></head>
<body style="margin:0;padding:0;background-color:#eeebe5;color:#1b1e23;font-family:Tahoma,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eeebe5" style="width:100%;background-color:#eeebe5;">
    <tr><td align="center" style="padding:24px 10px;">
      <!--[if mso]><table role="presentation" width="640" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" bgcolor="#ffffff" style="width:100%;max-width:640px;background-color:#ffffff;border:1px solid #ddd7c9;border-radius:12px;overflow:hidden;">
        <tr><td align="center" bgcolor="#10151f" style="padding:20px 24px;background-color:#10151f;border-bottom:4px solid #d4a84f;color:#ffffff;">
          ${renderContactLogo(includeLogo)}
        </td></tr>
        <tr><td dir="rtl" align="right" style="padding:28px 24px 26px;font-family:Tahoma,Arial,sans-serif;line-height:1.7;">
          <p dir="ltr" style="margin:0 0 5px;text-align:right;color:#865a16;font-size:11px;letter-spacing:1px;font-weight:bold;">WEBSITE ENQUIRY</p>
          <h1 style="margin:0 0 8px;color:#10151f;font-size:27px;line-height:1.4;">طلب تواصل جديد</h1>
          <p style="margin:0 0 20px;color:#646b75;font-size:14px;">تم استلام استفسار جديد من الموقع الإلكتروني لمجموعة فري إم.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:20px;"><tr><td bgcolor="#faf6ed" style="background-color:#faf6ed;border-right:3px solid #be8b39;border-radius:5px;padding:12px 15px;">
            <div style="color:#865a16;font-size:12px;">الخدمة المطلوبة</div>
            <div style="font-size:16px;font-weight:bold;color:#10151f;overflow-wrap:anywhere;">${escapeHtml(data.service.ar)}</div>
            <div dir="ltr" style="font-size:12px;color:#646b75;text-align:right;">${escapeHtml(data.service.en)}</div>
          </td></tr></table>
          <h2 style="font-size:15px;color:#151b27;margin:0 0 8px;">بيانات العميل</h2>
          <table role="presentation" dir="rtl" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;table-layout:fixed;border:1px solid #e5e1d9;border-radius:7px;margin-bottom:20px;">
            <tr><td width="30%" valign="top" style="padding:10px 12px;border-bottom:1px solid #ede9e2;color:#666a73;font-size:12px;">الاسم</td><td dir="auto" align="right" valign="top" style="padding:10px 12px;border-bottom:1px solid #ede9e2;color:#10151f;font-size:14px;font-weight:bold;word-break:break-word;overflow-wrap:anywhere;">${name}</td></tr>
            <tr><td valign="top" style="padding:10px 12px;border-bottom:1px solid #ede9e2;color:#666a73;font-size:12px;">البريد الإلكتروني</td><td dir="ltr" align="right" valign="top" style="padding:10px 12px;border-bottom:1px solid #ede9e2;font-size:14px;word-break:break-all;overflow-wrap:anywhere;"><a href="${emailLink}" style="color:#865a16;text-decoration:none;font-weight:bold;">${email}</a></td></tr>
            <tr><td valign="top" style="padding:10px 12px;color:#666a73;font-size:12px;">رقم الهاتف</td><td dir="ltr" align="right" valign="top" style="padding:10px 12px;color:#10151f;font-size:14px;font-weight:bold;word-break:break-word;overflow-wrap:anywhere;">${phone}</td></tr>
          </table>
          <h2 style="font-size:15px;color:#151b27;margin:0 0 8px;">تفاصيل الطلب</h2>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;table-layout:fixed;margin-bottom:22px;"><tr><td dir="auto" align="right" bgcolor="#f7f6f3" style="background-color:#f7f6f3;border:1px solid #e5e1d9;border-radius:7px;padding:15px;font-size:14px;color:#333943;line-height:1.9;word-wrap:break-word;word-break:break-word;overflow-wrap:anywhere;">${details}</td></tr></table>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="#10151f" style="background-color:#10151f;border-radius:6px;">
            <a href="${emailLink}" style="display:block;padding:13px 12px;color:#ffffff;font-size:14px;line-height:1.5;font-weight:bold;text-decoration:none;border:1px solid #10151f;border-radius:6px;">الرد على العميل <span style="color:#e4b95f;">←</span></a>
          </td></tr></table>
          <p style="margin:14px 0 0;text-align:center;color:#646b75;font-size:12px;">${escapeHtml(receivedAt)} · بتوقيت القاهرة</p>
        </td></tr>
        <tr><td align="center" bgcolor="#faf9f6" style="background-color:#faf9f6;border-top:1px solid #e5e1d9;padding:15px;color:#686d76;font-size:12px;line-height:1.7;">
          <div dir="ltr" style="color:#865a16;font-weight:bold;letter-spacing:1px;">FREY-M COMPANY GROUP</div>
          <div>إشعار تلقائي من نموذج التواصل بالموقع الإلكتروني.</div>
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body></html>`;

  return { html, text };
}

const confirmationCopy = {
  ar: {
    subject: "تم استلام طلبك | Frey-M",
    heading: "تم استلام طلبك بنجاح",
    body: "شكرًا لتواصلك مع مجموعة فري إم. استلمنا طلبك، وسيتواصل معك فريقنا في أقرب وقت.",
    serviceLabel: "الخدمة المطلوبة",
    footer: "رسالة تأكيد تلقائية من موقع مجموعة فري إم.",
  },
  en: {
    subject: "We received your request | Frey-M",
    heading: "We received your request",
    body: "Thank you for contacting Frey-M Company Group. Our team will get back to you as soon as possible.",
    serviceLabel: "Requested service",
    footer: "This is an automated confirmation from the Frey-M website.",
  },
} as const;

export function buildContactConfirmationEmail(service: string, language: Language, includeLogo: boolean) {
  const { subject, heading, body, serviceLabel, footer } = confirmationCopy[language];
  const direction = language === "ar" ? "rtl" : "ltr";
  const serviceSide = direction === "rtl" ? "right" : "left";
  const text = [heading, "", body, "", `${serviceLabel}: ${service}`, "", footer].join("\n");

  const html = `<!doctype html>
<html lang="${language}" dir="${direction}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${subject}</title></head>
<body style="margin:0;padding:0;background-color:#eeebe5;color:#10151f;font-family:Tahoma,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eeebe5" style="width:100%;background-color:#eeebe5;">
    <tr><td align="center" style="padding:24px 12px;">
      <!--[if mso]><table role="presentation" width="560" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" bgcolor="#ffffff" style="width:100%;max-width:560px;background-color:#ffffff;border:1px solid #ded7ca;border-radius:16px;font-family:Tahoma,Arial,sans-serif;">
        <tr><td align="center" bgcolor="#10151f" style="padding:16px 24px 14px;background-color:#10151f;border-bottom:3px solid #d4a84f;border-radius:15px 15px 0 0;">
          ${renderContactLogo(includeLogo)}
        </td></tr>
        <tr><td dir="${direction}" align="center" style="padding:29px 24px 32px;color:#10151f;">
          <table role="presentation" aria-hidden="true" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto 16px;"><tr>
            <td width="46" height="46" align="center" valign="middle" bgcolor="#fbf6eb" style="width:46px;height:46px;background-color:#fbf6eb;border:1px solid #e1c78d;border-radius:50%;color:#865a16;font:bold 25px/46px Arial,sans-serif;">&#10003;</td>
          </tr></table>
          <h1 style="margin:0 0 12px;color:#10151f;font-size:30px;line-height:1.35;font-weight:bold;">${heading}</h1>
          <p style="max-width:390px;margin:0 auto 22px;color:#515966;font-size:15px;line-height:1.9;">${body}</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#faf6ed" style="width:100%;background-color:#faf6ed;border:1px solid #e8dcc5;border-radius:8px;">
            <tr><td dir="${direction}" align="${serviceSide}" style="padding:13px 16px;border-radius:7px;border-${serviceSide}:3px solid #be8b39;">
              <div style="color:#754b12;font-size:12px;font-weight:bold;line-height:1.6;">${serviceLabel}</div>
              <div style="margin-top:3px;color:#10151f;font-size:16px;font-weight:bold;line-height:1.55;">${escapeHtml(service)}</div>
            </td></tr>
          </table>
        </td></tr>
        <tr><td dir="${direction}" align="center" bgcolor="#faf8f4" style="padding:15px 16px;background-color:#faf8f4;border-top:1px solid #ebe4d7;border-radius:0 0 15px 15px;color:#5d626a;font-size:12px;line-height:1.65;">
          ${footer}
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body></html>`;

  return { subject, html, text };
}
