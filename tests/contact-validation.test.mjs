import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidContactEmail, normalizeEgyptianMobile } from "../src/lib/contact-validation.ts";

test("accepts all Egyptian mobile prefixes", () => {
  for (const prefix of ["010", "011", "012", "015"]) {
    assert.equal(normalizeEgyptianMobile(`${prefix}12345678`), `${prefix}12345678`);
  }
});

test("normalizes international formats, separators and Arabic digits", () => {
  for (const number of ["+20 101 234 5678", "00201012345678", "010-1234-5678", "٠١٠١٢٣٤٥٦٧٨", "۰۱۰۱۲۳۴۵۶۷۸"]) {
    assert.equal(normalizeEgyptianMobile(number), "01012345678", number);
  }
});

test("rejects invalid, foreign, non-mobile and incomplete numbers", () => {
  for (const number of ["12345678901", "01312345678", "01412345678", "0101234567", "010123456789", "009661012345678", "+12125551234", "0101234abc8", "0223456789", "+2001012345678", "01012345678+", ""]) {
    assert.equal(normalizeEgyptianMobile(number), null, number);
  }
});

test("accepts standard email formats, including aliases and business domains", () => {
  for (const email of ["ahmed@gmail.com", "name.surname+sales@example.co.uk", "info@example.com.eg", "a@sub.example.org", "user@service.xn--p1ai", " ahmed@example.com "]) {
    assert.equal(isValidContactEmail(email), true, email);
  }
});

test("rejects malformed email addresses and header injection", () => {
  for (const email of ["name", "name@domain", "name@domain.", "name@.com", "name@domain..com", "name@@domain.com", "name with space@example.com", ".name@example.com", "name..surname@example.com", "name.@example.com", "name@-example.com", "name@example-.com", "name@ex_ample.com", "name@domain.1", "a@example.com\r\nBcc:test@example.com", "<a@example.com>", `${"a".repeat(65)}@example.com`]) {
    assert.equal(isValidContactEmail(email), false, email);
  }
});
