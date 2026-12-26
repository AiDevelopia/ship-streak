export function rankLeaderboard<
  T extends { streak: number }
>(entries: T[]) {
  return [...entries]
    .sort((a, b) => b.streak - a.streak)
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));
}