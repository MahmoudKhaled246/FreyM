import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidContactEmail, normalizePhone } from "../src/lib/contact-validation.ts";

test("accepts all Egyptian mobile prefixes", () => {
  for (const prefix of ["010", "011", "012", "015"]) {
    assert.equal(normalizePhone(`${prefix}12345678`), `+20${prefix.slice(1)}12345678`);
  }
});

test("normalizes international formats, separators and Arabic digits", () => {
  for (const number of ["+20 101 234 5678", "00201012345678", "010-1234-5678", "٠١٠١٢٣٤٥٦٧٨", "۰۱۰۱۲۳۴۵۶۷۸"]) {
    assert.equal(normalizePhone(number), "+201012345678", number);
  }
});

test("rejects invalid, mismatched and incomplete numbers", () => {
  for (const number of ["12345678901", "01312345678", "01412345678", "0101234567", "010123456789", "009661012345678", "+12125551234", "0101234abc8", "+2001012345678", "01012345678+", ""]) {
    assert.equal(normalizePhone(number), null, number);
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

test("uses the selected calling code and keeps international numbers stable", () => {
  for (const [country, input, output] of [
    ["SA", "٠٥٠١٢٣٤٥٦٧", "+966501234567"],
    ["AE", "050 123 4567", "+971501234567"],
    ["US", "(212) 555-1234", "+12125551234"],
    ["GB", "020 7946 0018", "+442079460018"],
    ["IT", "06 12345678", "+390612345678"],
    ["EG", "0223456789", "+20223456789"],
  ]) {
    assert.equal(normalizePhone(input, country), output);
    assert.equal(normalizePhone(output, country), output);
  }
  for (const phone of ["+201012345678", "12", "1234567890123456", "123abc", "++12345678"]) {
    assert.equal(normalizePhone(phone, "SA"), null);
  }
  assert.equal(normalizePhone("123456789", "__proto__"), null);
});
