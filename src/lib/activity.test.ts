
import { describe, expect, it } from "vitest";
import { getActivity } from "./activity";

describe("getActivity", () => {
  const today = "2027-01-07";

  it("marks logged days correctly", () => {
    const result = getActivity(
      today,
      ["2027-01-07"],
      [],
    );

    expect(
      result.find((day) => day.date === "2027-01-07")?.status,
    ).toBe("logged");
  });

  it("marks rest days correctly", () => {
    const result = getActivity(
      today,
      [],
      [0],
    );

    // January 3, 2027 is Sunday.
    expect(
      result.find((day) => day.date === "2027-01-03")?.status,
    ).toBe("rest");
  });

  it("marks holidays separately from missed days", () => {
    const result = getActivity(
      today,
      [],
      [],
      ["2027-01-06"],
    );

    expect(
      result.find((day) => day.date === "2027-01-06")?.status,
    ).toBe("holiday");
  });

  it("marks an unlogged ordinary day as missed", () => {
    const result = getActivity(
      today,
      [],
      [],
      [],
    );

    expect(
      result.find((day) => day.date === "2027-01-05")?.status,
    ).toBe("missed");
  });

  it("returns seven days in chronological order", () => {
    const result = getActivity(today, [], []);

    expect(result).toHaveLength(7);
    expect(result[0].date).toBe("2027-01-01");
    expect(result[6].date).toBe("2027-01-07");
  });

  it("gives logged days priority over holidays", () => {
    const result = getActivity(
      today,
      ["2027-01-06"],
      [],
      ["2027-01-06"],
    );

    expect(
      result.find((day) => day.date === "2027-01-06")?.status,
    ).toBe("logged");
  });
});
