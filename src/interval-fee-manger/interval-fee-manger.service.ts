import { Injectable } from '@nestjs/common';

type IdType = string | number | undefined;

export interface IntervalFeeBase {
  id?: IdType;
  fromWeeks?: number;
  toWeeks?: number;
  amount?: number;
}

@Injectable()
export class IntervalFeeMangerService {
  splitFeesToExistAndNotExist<T extends IntervalFeeBase>(
    fees: T[],
  ): { newFees: T[]; existingFees: T[] } {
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

  handleUpdatingFees<T extends { id?: IdType }, E extends { id: IdType }>(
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

  handleDeletingFees<E extends { deletedDate?: Date | null }>(
    deletedFeeRecords: E[],
  ): E[] {
    for (const deletedFee of deletedFeeRecords) {
      deletedFee.deletedDate = new Date();
    }
    return deletedFeeRecords;
  }

  handleCreatingFees<T, EF>(
    newFees: T[],
    entityFactory: (dto: T) => EF,
    dtoValidator?: (dto: T) => string[],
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

  prepareIntervalFees<
    TDto extends IntervalFeeBase,
    TEntity extends { id?: IdType; deletedDate?: Date | null },
  >(
    dtos: TDto[] | undefined,
    existingEntities: TEntity[],
    entityFactory: (dto: TDto) => TEntity,
    dtoValidator?: (dto: TDto) => string[],
  ): TEntity[] {
    // If incoming fees are undefined (delete all):
    if (!dtos || dtos.length === 0) {
      return existingEntities.map((entity) => ({
        ...entity,
        deletedDate: new Date(),
      }));
    }

    // Split into existing/new by id
    const newDtos = dtos.filter((fee) => !fee.id);
    const existingDtos = dtos.filter((fee) => !!fee.id);

    // Create new entities
    const createdEntities: TEntity[] = [];
    for (const dto of newDtos) {
      if (dtoValidator) {
        const errors = dtoValidator(dto);
        if (errors.length > 0) throw new Error(errors.join('; '));
      }
      createdEntities.push(entityFactory(dto));
    }

    // Prepare updating/touched records
    const existingEntityMap = new Map(existingEntities.map((e) => [e.id, e]));
    const updatedRecords: TEntity[] = [];
    const touchedIds = new Set<IdType>();

    for (const dto of existingDtos) {
      const existing = dto.id ? existingEntityMap.get(dto.id) : undefined;
      if (existing) {
        touchedIds.add(dto.id);
        updatedRecords.push({ ...existing, ...dto });
      }
    }

    // Find not touched: will be deleted/soft-deleted
    const deletedEntities = existingEntities
      .filter((e) => !touchedIds.has(e.id))
      .map((e) => ({ ...e, deletedDate: new Date() }));

    return [...createdEntities, ...updatedRecords, ...deletedEntities];
  }
}
