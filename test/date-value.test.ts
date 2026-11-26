import { describe, expect, test } from "bun:test";

import { formatDateValue, parseDateValue } from "../src/gui/date-value";

const at = (year: number, month: number, day: number, hour = 12): number =>
  new Date(year, month - 1, day, hour, 0, 0, 0).getTime();

describe("formatDateValue", () => {
  test("uses the local day, not the UTC one", () => {
    expect(formatDateValue(at(2026, 11, 26))).toBe("2026-11-26");
    expect(formatDateValue(new Date(2026, 0, 1, 0, 30).getTime())).toBe("2026-01-01");
    expect(formatDateValue(new Date(2026, 11, 31, 23, 59).getTime())).toBe("2026-12-31");
  });

  test("pads single-digit months and days", () => {
    expect(formatDateValue(at(2026, 2, 3))).toBe("2026-02-03");
  });

  test("an absent instant is an empty field", () => {
    expect(formatDateValue(undefined)).toBe("");
    expect(formatDateValue(null)).toBe("");
    expect(formatDateValue(Number.NaN)).toBe("");
  });
});

describe("parseDateValue", () => {
  test("returns local midnight of the day", () => {
    expect(parseDateValue("2026-11-26")).toBe(at(2026, 11, 26, 0));
    expect(parseDateValue(" 2026-02-03 ")).toBe(at(2026, 2, 3, 0));
  });

  test("round-trips through formatDateValue", () => {
    for (const value of ["2026-01-01", "2026-11-26", "2026-12-31"]) {
      expect(formatDateValue(parseDateValue(value))).toBe(value);
    }
  });

  test("rejects impossible days and other shapes", () => {
    expect(parseDateValue("2026-02-30")).toBeUndefined();
    expect(parseDateValue("2026-13-01")).toBeUndefined();
    expect(parseDateValue("2026-00-10")).toBeUndefined();
    expect(parseDateValue("26/11/2026")).toBeUndefined();
    expect(parseDateValue("11/26/2026")).toBeUndefined();
    expect(parseDateValue("")).toBeUndefined();
    expect(parseDateValue("2026-1")).toBeUndefined();
  });
});