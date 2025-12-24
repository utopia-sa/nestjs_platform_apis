export type IntervalFeeType = {
  id?: string;
  fromWeeks?: number;
  toWeeks?: number;
  amount?: number;
};

export function splitFeesToExistAndNotExistUsingIdChecker<
  T extends IntervalFeeType,
>(fees: T[]): { newFees: T[]; existingFees: T[] } {
  const existingFees: T[] = [];
  const newFees: T[] = [];
  for (const fee of fees) {
    if (fee.id) {
      existingFees.push(fee);
    } else {
      newFees.push(fee);
    }
  }
  return { newFees, existingFees };
}

export function handleCreatingFees<T extends IntervalFeeType, E>(
  newFees: T[],
  factory: (dto: T) => E,
): E[] {
  return newFees.map((fee) => factory(fee));
}

export function handleUpdatingFees<
  T extends IntervalFeeType,
  E extends { id: any },
>(
  existingFeeDTOs: T[],
  persistedEntities: E[],
  updater?: (dto: T, entity: E) => void,
): { updatedRecords: E[]; notTouchedFees: E[] } {
  const updatedRecords: E[] = [];
  const notTouchedFees: E[] = [];

  for (const entity of persistedEntities) {
    const matchDto = existingFeeDTOs.find((dto) => dto.id === entity.id);
    if (matchDto) {
      if (updater) {
        updater(matchDto, entity);
      } else {
        // Shallow assign by default
        Object.assign(entity, matchDto);
      }
      updatedRecords.push(entity);
    } else {
      notTouchedFees.push(entity);
    }
  }
  return { updatedRecords, notTouchedFees };
}
