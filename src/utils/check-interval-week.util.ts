/**
 * Checks if an array of objects with fromWeeks and toWeeks contain any overlaps.
 * @param intervals Array of { fromWeeks: number; toWeeks: number }
 * @returns boolean - true if no overlap; false if overlap exists
 */
export function areIntervalWeekValid<
  T extends { fromWeeks: number; toWeeks: number },
>(intervals: T[]): boolean {
  // Sort by fromWeeks
  const sorted = intervals
    .map((item) => ({ from: item.fromWeeks, to: item.toWeeks }))
    .sort((a, b) => a.from - b.from);

  for (let i = 0; i < sorted.length - 1; i++) {
    const current = sorted[i];
    const next = sorted[i + 1];

    if (current.to >= next.from) {
      return false;
    }
  }
  return true;
}
