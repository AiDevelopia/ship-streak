import { describe, expect, it } from "vitest";
import { canAddHoliday, currentStreak, localDate } from "./streak";

// The basic counting rules.
describe("currentStreak", () => {
  // Three logs in a row.
  it("counts days in a row ending today", () => {
    expect(
      currentStreak(["2027-01-03", "2027-01-02", "2027-01-01"], "2027-01-03"),
    ).toBe(3);
  });

  // Today isn't over yet.
  it("still counts when the last log was yesterday", () => {
    expect(currentStreak(["2027-01-02", "2027-01-01"], "2027-01-03")).toBe(2);
  });

  // A missed day resets it.
  it("is zero after a missed day", () => {
    expect(currentStreak(["2027-01-01"], "2027-01-03")).toBe(0);
  });

  // Same day counts once.
  it("counts two logs on one day once", () => {
    expect(currentStreak(["2027-01-03", "2027-01-03"], "2027-01-03")).toBe(1);
  });
});

// Time zones.
describe("localDate", () => {
  // One moment, two different dates.
  it("uses the builder's own day", () => {
    const lateInLagos = new Date("2027-01-01T23:30:00Z"); // 00:30 on 2 Jan in Lagos
    expect(localDate(lateInLagos, "Africa/Lagos")).toBe("2027-01-02");
    expect(localDate(lateInLagos, "America/New_York")).toBe("2027-01-01");
  });
});

// Checks that a day off is skipped.
describe("rest days", () => {
  // Saturday and Monday logged, Sunday off.
  it("does not break the streak", () => {
    expect(currentStreak(["2027-01-02", "2027-01-04"], "2027-01-04", [0])).toBe(
      2,
    );
  });

  // A log on a day off gives no extra point.
  it("does not add to the streak", () => {
    expect(currentStreak(["2027-01-02", "2027-01-03"], "2027-01-03", [0])).toBe(
      1,
    );
  });
});

// Checks the holiday rules.
describe("holidays", () => {
  // The 6th is a holiday between two logs.
  it("does not break a streak", () => {
    expect(
      currentStreak(
        ["2027-01-05", "2027-01-07"],
        "2027-01-07",
        [],
        ["2027-01-06"],
      ),
    ).toBe(2);
  });

  // Sunday off, then a Monday holiday.
  it("works next to a rest day", () => {
    expect(
      currentStreak(
        ["2027-01-02", "2027-01-05"],
        "2027-01-05",
        [0],
        ["2027-01-04"],
      ),
    ).toBe(2);
  });

  // With 15 already used, the next one is refused.
  it("refuses the 16th holiday of the year", () => {
    const used = Array.from(
      { length: 15 },
      (_, i) => `2027-02-${String(i + 1).padStart(2, "0")}`,
    );
    expect(canAddHoliday("2027-03-01", "2027-01-01", used)).toBe(false);
    expect(canAddHoliday("2027-03-01", "2027-01-01", used.slice(1))).toBe(true);
  });

  // Yesterday is too late, today is fine.
  it("refuses a past date", () => {
    expect(canAddHoliday("2027-01-04", "2027-01-05", [])).toBe(false);
    expect(canAddHoliday("2027-01-05", "2027-01-05", [])).toBe(true);
  });
});
