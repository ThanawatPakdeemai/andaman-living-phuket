import assert from "node:assert/strict";
import { normalizePhone } from "../src/lib/phone.ts";

const valid: [string, string][] = [
  ["0812345678", "0812345678"],
  [" 081-234-5678 ", "0812345678"],
  ["(076) 123 456", "076123456"],
  ["+66 81 234 5678", "+66812345678"],
  ["+44 20 7946 0958", "+442079460958"],
  ["+1 (415) 555-2671", "+14155552671"],
  ["+7\u00a0999\u2011123\u201145\u201167", "+79991234567"], // non-breaking spaces and hyphens from phone autofill
];
for (const [input, expected] of valid) assert.equal(normalizePhone(input), expected, input);
for (const input of ["", "[QA] ทดสอบ", "abcdefgh", "--------", "0812345", "08123456789", "4155552671", "+0812345678", "081234567x", "+1234567890123456", "0812345678 ext 9"])
  assert.equal(normalizePhone(input), null, input);
console.log("phone ok");
