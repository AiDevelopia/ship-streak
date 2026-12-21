import { describe, expect, it } from "vitest";
import { currentStreak, localDate } from "./streak";

describe("currentStreak", () => {
  it("counts days in a row ending today", () => {
    expect(currentStreak(["2027-01-03", "2027-01-02", "2027-01-01"], "2027-01-03")).toBe(3);
  });

  it("still counts when the last log was yesterday", () => {
    expect(currentStreak(["2027-01-02", "2027-01-01"], "2027-01-03")).toBe(2);
  });

  it("is zero after a missed day", () => {
    expect(currentStreak(["2027-01-01"], "2027-01-03")).toBe(0);
  });

  it("counts two logs on one day once", () => {
    expect(currentStreak(["2027-01-03", "2027-01-03"], "2027-01-03")).toBe(1);
  });
});

describe("localDate", () => {
  it("uses the builder's own day", () => {
    const lateInLagos = new Date("2027-01-01T23:30:00Z"); // 00:30 on 2 Jan in Lagos
    expect(localDate(lateInLagos, "Africa/Lagos")).toBe("2027-01-02");
    expect(localDate(lateInLagos, "America/New_York")).toBe("2027-01-01");
  });
});
