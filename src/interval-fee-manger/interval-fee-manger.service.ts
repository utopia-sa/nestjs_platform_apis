import { Injectable } from '@nestjs/common';

// A type ID for all supported entity ID shapes
export type IdType = string | undefined;

export interface IntervalFeeBase {
  id?: IdType;
  fromWeeks?: number;
  toWeeks?: number;
  amount?: number;
  // Add additional fields as needed
}

@Injectable()
export class IntervalFeeMangerService {
  /**
   * Splits fees into those with (existing) and without (new) IDs.
   */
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

  /**
   * Handle updating fees already in DB (matched by id).
   * Returns: { notTouchedFees, updatedRecords }
   */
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

  /**
   * Mark fees as deleted (soft delete logic)
   */
  //   handleDeletingFees<E extends { deletedDate?: Date | null }>(
  //     deletedFeeRecords: E[],
  //   ): E[] {
  //     for (const deletedFee of deletedFeeRecords) {
  //       deletedFee.deletedDate = new Date();
  //     }
  //     return deletedFeeRecords;
  //   }

  //   /**
  //    * Purely prepares the updated fee array (NEW, UPDATED, SOFT-DELETED) for interval-based fees.
  //    * Returns array of plain objects (DTOs), suitable for further processing (e.g. validation, entity creation).
  //    *
  //    * @param dtos - Incoming fee DTOs (e.g., from API or update form)
  //    * @param existingEntities - Current (DB) entities
  //    * @returns Array of DTOs to insert/update/delete
  //    */
  //   //   prepareIntervalFees<TDto extends IntervalFeeBase, TId = IdType>(
  //   //     dtos: TDto[] | undefined,
  //   //     existingEntities: (TDto & { id: TId; deletedDate?: Date | null })[],
  //   //   ): Array<Partial<TDto> & { id?: TId; deletedDate?: Date | null }> {
  //   //     // If incoming fees are undefined or empty (delete all):
  //   //     if (!dtos || dtos.length === 0) {
  //   //       return existingEntities.map((entity) => ({
  //   //         ...entity,
  //   //         deletedDate: new Date(),
  //   //       }));
  //   //     }

  //   //     // New (no id), Existing (with id)
  //   //     const newDtos = dtos.filter((fee) => !fee.id);
  //   //     const existingDtos = dtos.filter((fee) => !!fee.id);

  //   //     // Prepare creations
  //   //     const createdDtos = newDtos.map((dto) => ({ ...dto }));

  //   //     // Prepare updates
  //   //     const existingEntityMap = new Map(existingEntities.map((e) => [e.id, e]));
  //   //     const updatedDtos: Array<Partial<TDto> & { id?: TId }> = [];
  //   //     const touchedIds = new Set<TId>();

  //   //     for (const dto of existingDtos) {
  //   //       //   const existing = dto.id ? existingEntityMap.get(dto.id) : undefined;
  //   //       const existing = dto.id
  //   //         ? existingEntityMap.get(dto.id as TId)
  //   //         : undefined;
  //   //       if (existing) {
  //   //         touchedIds.add(dto.id as TId);
  //   //         updatedDtos.push({ ...existing, ...dto });
  //   //       }
  //   //     }

  //   //     // Mark for deletion (soft delete if not touched)
  //   //     const deletedDtos = existingEntities
  //   //       .filter((e) => !touchedIds.has(e.id))
  //   //       .map((e) => ({ ...e, deletedDate: new Date() }));

  //   //     return [...createdDtos, ...updatedDtos, ...deletedDtos];
  //   //   }

  //   prepareIntervalFees<
  //     TDto extends IntervalFeeBase,
  //     TId extends IdType = IdType,
  //   >(
  //     dtos: TDto[] | undefined,
  //     existingEntities: (TDto & { id: TId; deletedDate?: Date | null })[],
  //   ): Array<Partial<TDto> & { id?: TId; deletedDate?: Date | null }> {
  //     if (!dtos || dtos.length === 0) {
  //       return existingEntities.map((entity) => ({
  //         ...entity,
  //         deletedDate: new Date(),
  //       }));
  //     }

  //     const newDtos = dtos.filter((fee) => !fee.id) as Partial<TDto>[];
  //     const existingDtos = dtos.filter((fee) => !!fee.id);

  //     // Always ensure all return items have { id, deletedDate? }
  //     const createdDtos = newDtos.map((dto) => ({
  //       ...dto,
  //       deletedDate: undefined,
  //     }));

  //     const existingEntityMap = new Map(existingEntities.map((e) => [e.id, e]));
  //     const updatedDtos: Array<
  //       Partial<TDto> & { id?: TId; deletedDate?: Date | null }
  //     > = [];
  //     const touchedIds = new Set<TId>();

  //     for (const dto of existingDtos) {
  //       const id = dto.id as TId;
  //       const existing = id ? existingEntityMap.get(id) : undefined;
  //       if (existing) {
  //         touchedIds.add(id);
  //         updatedDtos.push({
  //           ...existing,
  //           ...dto,
  //           deletedDate: undefined,
  //         });
  //       }
  //     }

  //     const deletedDtos = existingEntities
  //       .filter((e) => !touchedIds.has(e.id))
  //       .map((e) => ({
  //         ...e,
  //         deletedDate: new Date(),
  //       }));

  //     return [...createdDtos, ...updatedDtos, ...deletedDtos];
  //   }

  prepareIntervalFees<
    TDto extends IntervalFeeBase,
    TId extends IdType = IdType,
  >(
    dtos: TDto[] | undefined,
    existingEntities: (TDto & { id: TId; deletedDate?: Date | null })[],
  ): Array<Partial<TDto> & { id?: TId; deletedDate?: Date | null }> {
    if (!dtos || dtos.length === 0) {
      return existingEntities.map((entity) => ({
        ...entity,
        id: entity.id,
        deletedDate: new Date(),
      }));
    }

    // New fee DTOs (id-less)
    const newDtos = dtos.filter((fee) => !fee.id);
    // Existing fee DTOs (have an id)
    const existingDtos = dtos.filter((fee) => !!fee.id);

    // Prepare creations
    const createdDtos = newDtos.map((dto) => ({
      ...dto,
      id: undefined,
      deletedDate: undefined,
    })) as Array<Partial<TDto> & { id?: TId; deletedDate?: Date | null }>;

    // Updating/touched records
    const existingEntityMap = new Map(existingEntities.map((e) => [e.id, e]));
    const updatedDtos: Array<
      Partial<TDto> & { id?: TId; deletedDate?: Date | null }
    > = [];
    const touchedIds = new Set<TId>();

    for (const dto of existingDtos) {
      const id = dto.id as TId;
      const existing = id ? existingEntityMap.get(id) : undefined;
      if (existing) {
        touchedIds.add(id);
        updatedDtos.push({
          ...existing,
          ...dto,
          id, // coerce id to desired type
          deletedDate: undefined,
        });
      }
    }

    // Deleted (soft-deleted) entries
    const deletedDtos = existingEntities
      .filter((e) => !touchedIds.has(e.id))
      .map((e) => ({
        ...e,
        id: e.id as TId,
        deletedDate: new Date(),
      })) as Array<Partial<TDto> & { id?: TId; deletedDate?: Date | null }>;

    // Type assertion is safe because all items have id and deletedDate in the correct format.
    return [...createdDtos, ...updatedDtos, ...deletedDtos];
  }
}
