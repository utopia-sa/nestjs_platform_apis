export function areIntervalWeekValid<
  T extends { fromWeeks?: number; toWeeks?: number },
>(intervals: T[]): boolean {
  // Defensive: do not allow undefined
  const sorted = intervals
    .filter(
      (item) => item.fromWeeks !== undefined && item.toWeeks !== undefined,
    )
    .map((item) => ({
      from: item.fromWeeks as number,
      to: item.toWeeks as number,
    }))
    .sort((a, b) => a.from - b.from);

  for (let i = 0; i < sorted.length - 1; i++) {
    const current = sorted[i];
    const next = sorted[i + 1];
    if (current.to >= next.from) {
      return false;
    }
  }
  // Optionally, also return false if some intervals were skipped:
  if (sorted.length !== intervals.length) return false;
  return true;
}
