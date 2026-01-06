import { PartialType } from '@nestjs/mapped-types';
import { CreateAirportDto } from './create-air-port.dto';

export class UpdateAirportDto extends PartialType(CreateAirportDto) {}
