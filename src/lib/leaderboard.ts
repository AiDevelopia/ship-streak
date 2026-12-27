type LeaderboardEntry = {
  handle: string;
  streak: number;
  latestLogDate: string;
};

export function rankLeaderboard<T extends LeaderboardEntry>(
  entries: readonly T[],
) {
  return [...entries]
    .sort(
      (a, b) =>
        b.streak - a.streak ||
        b.latestLogDate.localeCompare(a.latestLogDate) ||
        a.handle.localeCompare(b.handle),
    )
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));
}