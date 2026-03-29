import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  ValidateIf,
  IsEnum,
  ValidateNested,
} from 'class-validator';
import { PlatformEnum } from '../../auth/platform.enum';
import { CreateBusinessProfileDto } from '../b2b/dto/create-b2b-profile.dto';
import { CreateB2CProfileDto } from '../b2c/dto/create-b2c-profile.dto';
import { Type } from 'class-transformer';

export class CreateProfileDto {
  @IsEnum(PlatformEnum)
  @ApiProperty({
    description: 'The platform type, critical for validation rules',
    example: PlatformEnum.B2C,
  })
  platform: PlatformEnum;

  @ValidateIf((o) => o.platform === PlatformEnum.B2B)
  @Type(() => CreateBusinessProfileDto)
  @ValidateNested()
  @IsOptional()
  @ApiProperty({
    description: 'The business profile',
    type: CreateBusinessProfileDto,
  })
  businessProfile?: CreateBusinessProfileDto;

  @ValidateIf((o) => o.platform === PlatformEnum.B2C)
  @Type(() => CreateB2CProfileDto)
  @ValidateNested()
  @IsOptional()
  @ApiProperty({
    description: 'The personal profile',
    type: CreateB2CProfileDto,
  })
  personalProfile?: CreateB2CProfileDto;
}
