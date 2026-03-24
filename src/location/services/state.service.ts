import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IState, State } from 'country-state-city';
import { StateEntity } from '../entitites/state.entity';
import { CountryEntity } from '../entitites/country.entity';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';

/**
 * Handles all state-related operations.
 */
@Injectable()
export class StateService {
  constructor(
    @InjectRepository(StateEntity)
    private readonly stateRepository: Repository<StateEntity>,
    @InjectRepository(CountryEntity)
    private readonly countryRepository: Repository<CountryEntity>,
  ) {}

  async getStates(
    countryId: string,
    limit: number,
    offset: number,
    searchString?: string,
  ) {
    const countryRecord = await this.countryRepository.findOne({
      where: { id: countryId },
    });

    if (!countryRecord) {
      throw new HttpException('Country Not Found', HttpStatus.BAD_REQUEST);
    }

    let states: IState[] = State.getStatesOfCountry(countryRecord.isoCode);

    if (searchString) {
      const lowerSearch = searchString.toLowerCase();
      states = states.filter((s) => s.name.toLowerCase().includes(lowerSearch));
    }

    const total = states.length;
    states = states.slice(offset, offset + limit);

    return new PaginationResponseDto(states, total, states.length, offset);
  }

  async getStateRecordsOfCountry(countryId: string) {
    return this.stateRepository.find({
      where: { country: { id: countryId } },
    });
  }

  async getStateRecord(stateIso: string) {
    const record = await this.stateRepository.findOne({
      where: { isoCode: stateIso.toUpperCase() },
    });
    if (!record) {
      throw new HttpException('State Not Found', HttpStatus.BAD_REQUEST);
    }
    return record;
  }

  createStateEntities(states: IState[], countryId: string) {
    return states.map((state) =>
      this.stateRepository.create({
        ...state,
        latitude: state.latitude ?? undefined,
        longitude: state.longitude ?? undefined,
        country: { id: countryId },
      }),
    );
  }

  async createStateRecord(state: IState, countryId: string) {
    const entity = this.stateRepository.create({
      ...state,
      latitude: state.latitude ?? undefined,
      longitude: state.longitude ?? undefined,
      country: { id: countryId },
    });
    return this.stateRepository.save(entity);
  }
}
