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

// export function splitFeesToExistAndNotExist<T extends { id?: string }>(
//   fees: T[],
// ) {
//   const newFees: T[] = [];
//   const existingFees: T[] = [];
//   for (const fee of fees) {
//     if (!fee.id) {
//       newFees.push(fee);
//     } else {
//       existingFees.push(fee);
//     }
//   }
//   return { newFees, existingFees };
// }

// entityLike: your ORM entity
// dtoLike: your DTO (e.g. UpdateCourseFeeDto)
export function handleUpdatingFees<
  T extends { id?: string },
  E extends { id: string },
>(
  updateFees: T[],
  existingFees: E[],
): { notTouchedFees: E[]; updatedRecords: (E & T)[] } {
  const updatedRecords: (E & T)[] = [];
  const existingFeesMap = new Map(existingFees.map((fee) => [fee.id, fee]));

  for (const updateFee of updateFees) {
    if (updateFee.id) {
      const updatedFee = existingFeesMap.get(updateFee.id);
      if (updatedFee) {
        updatedRecords.push({ ...updatedFee, ...updateFee });
        existingFeesMap.delete(updateFee.id);
      }
    }
  }
  const notTouchedFees = Array.from(existingFeesMap.values());
  return { notTouchedFees, updatedRecords };
}

// For soft delete
export function handleDeletingFees<E extends { deletedDate?: Date | null }>(
  deletedFeeRecords: E[],
) {
  const deletedFeesEntities: E[] = [];
  for (const deletedFee of deletedFeeRecords) {
    deletedFee.deletedDate = new Date();
    deletedFeesEntities.push(deletedFee);
  }
  return deletedFeesEntities;
}

// For creation with validation
export function handleCreatingFees<T, EF>(
  newFees: T[],
  entityFactory: (dto: T) => EF,
  dtoValidator?: (dto: T) => string[], // returns array of errors/messages
): EF[] {
  const newFeesEntities: EF[] = [];
  for (const fee of newFees) {
    if (dtoValidator) {
      const messages = dtoValidator(fee);
      if (messages.length > 0) throw new Error(messages.join('; '));
    }
    newFeesEntities.push(entityFactory(fee));
  }
  return newFeesEntities;
}
