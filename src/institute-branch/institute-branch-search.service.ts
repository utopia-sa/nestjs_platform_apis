import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { searchQueryParamDto } from './dto/search-query.dto';

@Injectable()
export class InstituteBranchSearchService {
  constructor(
    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,
  ) {}

  async searchPublicInstitute(query: searchQueryParamDto) {
    const { destinationId, startingDate, age, durationPeriod, limit, offset } =
      query;

    const studentAge = age ? Number(age) : undefined;
    console.log(studentAge);

    const [items, total] = await this.instituteBranchRepo.findAndCount({
      where: {
        city: { id: destinationId },
        courses: {
          startingDate: startingDate
            ? LessThanOrEqual(new Date(startingDate + 'T23:59:59.999Z'))
            : undefined,
          endingDate: startingDate
            ? MoreThanOrEqual(new Date(startingDate + 'T00:00:00.000Z'))
            : undefined,
          fees: {
            fromWeeks: durationPeriod
              ? LessThanOrEqual(durationPeriod)
              : undefined, //1
            toWeeks: durationPeriod
              ? MoreThanOrEqual(durationPeriod)
              : undefined, // 4
          },
          minimumAge: studentAge ? LessThanOrEqual(studentAge) : undefined,
        },
        accommodations:
          studentAge && studentAge < 18
            ? { accommodationType: { uniqueKey: 'home_stay' } }
            : undefined,
      },
      order: { createdDate: 'ASC' },
      relations: {
        city: { country: true },
        assets: true,
        courses: { fees: { currency: true } },
        discounts: true,
      },
      take: limit,
      skip: (offset - 1) * limit,
    });

    const itemsWithSortedAssets = items.map((item) => {
      if (item.assets) {
        item.assets.sort((a, b) => a.sortableKey.localeCompare(b.sortableKey));
      }
      return item;
    });

    return new PaginationResponseDto(
      itemsWithSortedAssets,
      total,
      items.length,
      offset,
    );
  }
}
