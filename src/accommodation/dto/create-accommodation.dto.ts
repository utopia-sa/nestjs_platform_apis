import {
  IsNumber,
  IsNotEmpty,
  IsUUID,
  ValidateNested,
  ArrayNotEmpty,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CreateAccommodationFeeDto } from './create-accommodation-fee.dto';
import { Type } from 'class-transformer';
import { CreateAccommodationDepositFeeDto } from './create-accommodation-refundable-deposite-fee.dto';
import { CreateAccommodationUnderAgeFeeDto } from './create-accommodation-under-age-fee.dto';

export class CreateAccommodationDto {
  // @IsNumber()
  // @IsNotEmpty()
  // @ApiProperty({
  //   example: '17',
  //   description: 'Under this age it will have some additional fees',
  // })
  // underAgeSupplement: number;

  // @IsNumber()
  // @IsNotEmpty()
  // @ApiProperty({
  //   example: '18',
  //   description: 'minimum age to be accepted',
  // })
  // minimumAge: number;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-accommodation-type',
    description: 'UUID of the accommodation type.',
  })
  accommodationTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-room-type',
    description: 'UUID of the room type.',
  })
  roomTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-bathroom-type',
    description: 'UUID of the bathroom type.',
  })
  bathroomTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-diet-type',
    description: 'UUID of the diet type.',
  })
  dietTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-institute-branch',
    description: 'UUID of the institute branch.',
  })
  instituteBranchId: string;

  @ValidateNested({ each: true })
  @Type(() => CreateAccommodationFeeDto)
  @ArrayNotEmpty()
  @ApiProperty({ type: () => CreateAccommodationFeeDto, isArray: true })
  fees: CreateAccommodationFeeDto[];

  @ValidateNested({ each: true })
  @Type(() => CreateAccommodationDepositFeeDto)
  @ApiProperty({ type: () => CreateAccommodationDepositFeeDto })
  depositFee: CreateAccommodationDepositFeeDto;

  @ValidateNested({ each: true })
  @Type(() => CreateAccommodationUnderAgeFeeDto)
  @ApiProperty({ type: () => CreateAccommodationUnderAgeFeeDto })
  underAgeFee: CreateAccommodationUnderAgeFeeDto;
}
