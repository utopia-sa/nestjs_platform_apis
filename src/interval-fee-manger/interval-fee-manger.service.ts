import { Injectable } from '@nestjs/common';
import { IdType, IntervalFeeBase } from './interval-fee.interface';

// A type ID for all supported entity ID shapes

@Injectable()
export class IntervalFeeMangerService {
  splitFeesToExistAndNotExist<T extends IntervalFeeBase>(
    feesDto: T[],
  ): { newFeesDto: T[]; existingFeesDto: T[] } {
    const existingFeesDto: T[] = [];
    const newFeesDto: T[] = [];
    for (const fee of feesDto) {
      if (fee.id) {
        existingFeesDto.push(fee);
      } else {
        newFeesDto.push(fee);
      }
    }
    return { newFeesDto, existingFeesDto };
  }

  handleUpdatingFees<T extends { id?: IdType }, E extends { id: IdType }>(
    updateFeesDto: T[],
    existingFeesDto: E[],
  ): { notTouchedFees: E[]; updatedRecords: (E & T)[] } {
    const updatedRecords: (E & T)[] = [];
    const existingFeesMap = new Map(
      existingFeesDto.map((fee) => [fee.id, fee]),
    );
    for (const updateFee of updateFeesDto) {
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

  //   createDtoArrayToBeCreated<
  //     TDto extends { id?: TId; deletedDate?: Date | null },
  //     TId,
  //   >(inputDtoArray: Array<Partial<TDto>>): TDto[] {
  //     return inputDtoArray.map((dto) => ({
  //       ...dto,
  //       id: undefined,
  //       deletedDate: undefined,
  //     })) as TDto[];
  //   }

  //   createIntervalFeeArrayToBeCreated(
  //     inputDtoArray: Array<Partial<IntervalFeeBase>>,
  //   ): IntervalFeeBase[] {
  //     return inputDtoArray.map((dto) => ({
  //       ...dto,
  //       id: undefined,
  //       currency: dto.currency ? { id: dto.currency.id } : undefined,
  //     }));
  //   }

  createIntervalFeeArrayToBeCreated(
    inputDtoArray: Array<Partial<IntervalFeeBase> & { currencyId?: string }>,
  ): IntervalFeeBase[] {
    return inputDtoArray.map((dto) => {
      const { currencyId, ...rest } = dto;
      return {
        ...rest,
        id: undefined,
        currency: currencyId ? { id: currencyId } : undefined,
      };
    });
  }

  createUpdatedDtoArray<TDto extends IntervalFeeBase>(
    existingEntities: Array<TDto>,
    updateDtoArray: TDto[],
  ) {
    const existingEntityMap = new Map<IdType, TDto>(
      existingEntities.map((e) => [e.id, e]),
    );
    const updatedDtoArray: TDto[] = [];
    const touchedIds = new Set<IdType>();

    for (const dto of updateDtoArray) {
      const id = dto.id;
      const existing = id ? existingEntityMap.get(id) : undefined;
      if (existing) {
        touchedIds.add(id);
        updatedDtoArray.push({
          ...existing,
          ...dto,
          id, // ensure id is set
          deletedDate: undefined,
        } as TDto);
      }
    }

    return { updatedDtoArray, touchedIds };
  }

  createDeletedDtoArray<TDto extends IntervalFeeBase, TId>(
    existingEntities: Array<TDto>,
    touchedIds: Set<IdType>,
  ) {
    return existingEntities
      .filter((e) => !touchedIds.has(e.id))
      .map((e) => ({
        ...e,
        id: e.id,
        deletedDate: new Date(),
        // currency: { id: e.currency?.id },
      })) as Array<Partial<TDto> & { id?: TId; deletedDate?: Date | null }>;
  }

  markEntitiesAsDeleted<T extends { id: string }>(
    entities: T[],
  ): (T & { deletedDate: Date })[] {
    return entities.map((entity) => ({
      ...entity,
      id: entity.id,
      deletedDate: new Date(),
    }));
  }

  prepareIntervalFees<TDto extends IntervalFeeBase>(
    dtoArray: TDto[] | undefined,

    existingEntities: TDto[],
  ) {
    if (!dtoArray || dtoArray.length === 0) {
      return existingEntities.map((entity) => ({
        ...entity,
        id: entity.id,
        deletedDate: new Date(),
      }));
    }

    // New fee DTOs (id-less)
    const { newFeesDto, existingFeesDto } =
      this.splitFeesToExistAndNotExist(dtoArray);

    // Prepare creations
    const dtoArrayToBeCreated =
      this.createIntervalFeeArrayToBeCreated(newFeesDto);

    // console.log(dtoArrayToBeCreated);

    // // Updating/touched records
    const { updatedDtoArray, touchedIds } = this.createUpdatedDtoArray(
      existingEntities,
      existingFeesDto,
    );

    // prepare records to be deleted
    const deletedDtoArray = this.createDeletedDtoArray(
      existingEntities,
      touchedIds,
    );

    return [...dtoArrayToBeCreated, ...updatedDtoArray, ...deletedDtoArray];
  }
}
