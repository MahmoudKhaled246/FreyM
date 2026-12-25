export const callingCodes: Readonly<Record<string, string>> = {
  EG: "20", SA: "966", AE: "971", KW: "965", QA: "974", BH: "973", OM: "968", JO: "962", LB: "961", IQ: "964", PS: "970", SY: "963", YE: "967", LY: "218", SD: "249", TN: "216", DZ: "213", MA: "212", MR: "222", SO: "252", DJ: "253", KM: "269",
  AD: "376", AF: "93", AG: "1", AI: "1", AL: "355", AM: "374", AO: "244", AR: "54", AS: "1", AT: "43", AU: "61", AW: "297", AX: "358", AZ: "994",
  BA: "387", BB: "1", BD: "880", BE: "32", BF: "226", BG: "359", BJ: "229", BL: "590", BM: "1", BN: "673", BO: "591", BQ: "599", BR: "55", BS: "1", BT: "975", BW: "267", BY: "375", BZ: "501",
  CA: "1", CC: "61", CD: "243", CF: "236", CG: "242", CH: "41", CI: "225", CK: "682", CL: "56", CM: "237", CN: "86", CO: "57", CR: "506", CU: "53", CV: "238", CW: "599", CX: "61", CY: "357", CZ: "420",
  DE: "49", DK: "45", DM: "1", DO: "1", EC: "593", EE: "372", EH: "212", ER: "291", ES: "34", ET: "251", FI: "358", FJ: "679", FK: "500", FM: "691", FO: "298", FR: "33",
  GA: "241", GB: "44", GD: "1", GE: "995", GF: "594", GG: "44", GH: "233", GI: "350", GL: "299", GM: "220", GN: "224", GP: "590", GQ: "240", GR: "30", GT: "502", GU: "1", GW: "245", GY: "592",
  HK: "852", HN: "504", HR: "385", HT: "509", HU: "36", ID: "62", IE: "353", IL: "972", IM: "44", IN: "91", IO: "246", IR: "98", IS: "354", IT: "39", JE: "44", JM: "1", JP: "81",
  KE: "254", KG: "996", KH: "855", KI: "686", KN: "1", KP: "850", KR: "82", KY: "1", KZ: "7", LA: "856", LC: "1", LI: "423", LK: "94", LR: "231", LS: "266", LT: "370", LU: "352", LV: "371",
  MC: "377", MD: "373", ME: "382", MF: "590", MG: "261", MH: "692", MK: "389", ML: "223", MM: "95", MN: "976", MO: "853", MP: "1", MQ: "596", MS: "1", MT: "356", MU: "230", MV: "960", MW: "265", MX: "52", MY: "60", MZ: "258",
  NA: "264", NC: "687", NE: "227", NF: "672", NG: "234", NI: "505", NL: "31", NO: "47", NP: "977", NR: "674", NU: "683", NZ: "64",
  PA: "507", PE: "51", PF: "689", PG: "675", PH: "63", PK: "92", PL: "48", PM: "508", PR: "1", PT: "351", PW: "680", PY: "595", RE: "262", RO: "40", RS: "381", RU: "7", RW: "250",
  SB: "677", SC: "248", SE: "46", SG: "65", SH: "290", SI: "386", SJ: "47", SK: "421", SL: "232", SM: "378", SN: "221", SR: "597", SS: "211", ST: "239", SV: "503", SX: "1", SZ: "268",
  TC: "1", TD: "235", TG: "228", TH: "66", TJ: "992", TK: "690", TL: "670", TM: "993", TO: "676", TR: "90", TT: "1", TV: "688", TW: "886", TZ: "255",
  UA: "380", UG: "256", US: "1", UY: "598", UZ: "998", VA: "39", VC: "1", VE: "58", VG: "1", VI: "1", VN: "84", VU: "678", WF: "681", WS: "685", XK: "383", YT: "262", ZA: "27", ZM: "260", ZW: "263",
};

const nationalPatterns: Record<string, RegExp> = {
  "1": /^[2-9]\d{2}[2-9]\d{6}$/,
  "20": /^(?:1[0125]\d{8}|[23]\d{7,8}|[4-9]\d{8})$/,
  "966": /^(?:5|1)\d{8}$/, "971": /^(?:5\d{8}|[234679]\d{7})$/,
  "965": /^\d{8}$/, "974": /^\d{8}$/, "973": /^\d{8}$/, "968": /^\d{8}$/,
  "44": /^[1-9]\d{8,9}$/, "91": /^[1-9]\d{9}$/, "33": /^[1-9]\d{8}$/,
};

// Check national lengths where known and enforce international format everywhere.
export function normalizePhone(value: string, country = "EG"): string | null {
  if (!Object.hasOwn(callingCodes, country) || value.length > 40 || /[\r\n]/.test(value)) return null;
  const code = callingCodes[country];
  const compact = value.trim()
    .replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/[ ()-]/g, "");
  const international = /^(?:\+|00)/.test(compact);
  let number = compact.replace(/^(?:\+|00)/, "");
  if (international) {
    if (!number.startsWith(code)) return null;
    number = number.slice(code.length);
  } else if (["20","966","971","44","33","91","49","61","962","964","212","213","90","92","27","31","81","880","63","234","254","98","249","963","961","970","218"].includes(code)) {
    number = number.replace(/^0/, "");
  }
  if (!/^\d{4,}$/.test(number) || /^0+$/.test(number) || number.length + code.length > 15) return null;
  if (nationalPatterns[code] && !nationalPatterns[code].test(number)) return null;
  return "+" + code + number;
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
