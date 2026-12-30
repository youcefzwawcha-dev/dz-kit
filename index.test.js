import test from "node:test";
import assert from "node:assert/strict";
import { isMobile, toInternational, toLocal, formatDZD, centimesToDinars } from "../index.js";

test("accepts common formats", () => {
  for (const n of ["0551234567", "06 61 23 45 67", "+213 771-23-45-67", "00213551234567"])
    assert.equal(isMobile(n), true, n);
});
test("rejects invalid numbers", () => {
  for (const n of ["0451234567", "055123456", "+2130551234567", "abc", ""])
    assert.equal(isMobile(n), false, n);
});
test("converts formats", () => {
  assert.equal(toInternational("0551234567"), "+213551234567");
  assert.equal(toLocal("+213551234567"), "0551234567");
  assert.equal(toLocal("123"), null);
});
test("money", () => {
  assert.match(formatDZD(1500), /DZD|DA/);
  assert.equal(centimesToDinars(150000), 1500);
  assert.throws(() => formatDZD(NaN), TypeError);
});
