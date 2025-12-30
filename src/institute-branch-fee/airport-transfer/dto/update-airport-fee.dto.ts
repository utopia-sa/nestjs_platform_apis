import { PartialType } from '@nestjs/swagger';
import { CreateAirportTransferFeeDto } from './create-airport-fee.dto';

export class UpdateAirportTransferFeeDto extends PartialType(
    CreateAirportTransferFeeDto,
) { }