// Accept Egyptian mobile numbers locally or with Egypt's international code.
// Formatting separators and Arabic/Arabic-Indic digits are supported.
export function normalizeEgyptianMobile(value: string): string | null {
  const digits = value.trim()
    .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0));

  if (digits.length > 40 || !/^[+\d\s()-]+$/.test(digits)) return null;

  const compact = digits.replace(/[\s()-]/g, "");
  if (/^01[0125]\d{8}$/.test(compact)) return compact;
  if (/^(?:\+20|0020)1[0125]\d{8}$/.test(compact)) {
    return `0${compact.slice(compact.startsWith("+") ? 3 : 4)}`;
  }
  return null;
}

// Validate a standard unquoted email address and a fully qualified domain.
// Syntax validation does not prove that the mailbox exists or is owned by
// the visitor; that would require a separate verification flow.
export function isValidContactEmail(value: string): boolean {
  const email = value.trim();
  if (email.length > 254) return false;

  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64) return false;
  if (!/^[a-z\d!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z\d!#$%&'*+/=?^_`{|}~-]+)*$/i.test(local)) return false;

  const labels = domain.split(".");
  if (labels.length < 2 || domain.length > 253) return false;
  if (!labels.every((label) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label))) return false;
  return /^(?:[a-z]{2,63}|xn--[a-z\d-]{2,59})$/i.test(labels[labels.length - 1]);
}
