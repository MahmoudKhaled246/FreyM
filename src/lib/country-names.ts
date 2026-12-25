import "server-only";
import { callingCodes } from "./contact-validation";

// Browsers and Node may use different ICU translations. Share the server's labels.
const ar = new Intl.DisplayNames("ar", { type: "region" });
const en = new Intl.DisplayNames("en", { type: "region" });

export const countryNames = Object.fromEntries(
  Object.keys(callingCodes).map(iso => [
    iso,
    iso === "PS"
      ? { ar: "فلسطين", en: "Palestine" }
      : { ar: ar.of(iso) ?? iso, en: en.of(iso) ?? iso },
  ]),
);
