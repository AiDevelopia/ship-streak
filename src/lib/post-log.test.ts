import { describe, expect, it } from "vitest";
import { MAX_LOG_LENGTH, prepareLog } from "./post-log";

const builder = { handle: "ada", timeZone: "Africa/Lagos" };
const now = new Date("2026-12-29T12:00:00Z");

describe("prepareLog", () => {
  it("accepts a log and trims it", () => {
    expect(prepareLog({ text: "  Shipped it  ", link: "" }, builder, now)).toEqual(
      {
        ok: true,
        log: { handle: "ada", date: "2026-12-29", text: "Shipped it" },
      },
    );
  });

  it("rejects an empty log", () => {
    for (const text of ["", "   ", undefined, null, 42]) {
      expect(prepareLog({ text }, builder, now).ok).toBe(false);
    }
  });

  it("allows 280 characters but not 281", () => {
    const longest = "a".repeat(MAX_LOG_LENGTH);
    expect(prepareLog({ text: longest }, builder, now).ok).toBe(true);
    expect(prepareLog({ text: `${longest}a` }, builder, now).ok).toBe(false);
  });

  it("keeps http and https links", () => {
    for (const link of ["http://example.com", "https://example.com/a?b=1"]) {
      const result = prepareLog({ text: "Hi", link }, builder, now);
      expect(result.ok && result.log.link).toBe(link);
    }
  });

  it("rejects other links", () => {
    const links = [
      "javascript:alert(1)",
      "data:text/html,hi",
      "ftp://example.com",
      "example.com",
      42,
    ];
    for (const link of links) {
      expect(prepareLog({ text: "Hi", link }, builder, now).ok).toBe(false);
    }
  });

  it("dates the log in the builder's own time zone", () => {
    const lateUtc = new Date("2026-12-29T23:30:00Z");
    const dateIn = (timeZone: string) => {
      const result = prepareLog(
        { text: "Hi" },
        { handle: "ada", timeZone },
        lateUtc,
      );
      return result.ok && result.log.date;
    };

    expect(dateIn("Africa/Lagos")).toBe("2026-12-30");
    expect(dateIn("America/New_York")).toBe("2026-12-29");
  });

  it("ignores a builder or date sent with the form", () => {
    const input = { text: "Hi", handle: "someone-else", date: "2020-01-01" };
    const result = prepareLog(input, builder, now);
    expect(result.ok && result.log).toMatchObject({
      handle: "ada",
      date: "2026-12-29",
    });
  });
});
