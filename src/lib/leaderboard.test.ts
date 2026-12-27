import { describe, expect, it } from "vitest";
import { rankLeaderboard } from "./leaderboard";

describe("rankLeaderboard", () => {
  it("sorts by streak, then by most recent log date", () => {
    const ranked = rankLeaderboard([
      { handle: "older", streak: 4, latestLogDate: "2026-12-25" },
      { handle: "lower", streak: 1, latestLogDate: "2026-12-27" },
      { handle: "newer", streak: 4, latestLogDate: "2026-12-27" },
    ]);

    expect(ranked.map((entry) => entry.handle)).toEqual([
      "newer",
      "older",
      "lower",
    ]);
    expect(ranked.map((entry) => entry.rank)).toEqual([1, 2, 3]);
  });
});