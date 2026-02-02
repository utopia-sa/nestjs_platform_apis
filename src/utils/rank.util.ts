import { LexoRank } from '@dalet-oss/lexorank';

export function generateLexorank(
  before: string | null,
  after: string | null,
): string {
  // If both before and after exist, insert between them
  if (before && after) {
    return LexoRank.parse(before).between(LexoRank.parse(after)).toString();
  }
  // If only before is set, insert after it (to the end)
  if (before) {
    return LexoRank.parse(before).between(LexoRank.max()).toString();
  }
  // If only after is set, insert before it (to the start)
  if (after) {
    return LexoRank.min().between(LexoRank.parse(after)).toString();
  }
  // If the list is empty, use the middle
  return LexoRank.middle().toString();
}
