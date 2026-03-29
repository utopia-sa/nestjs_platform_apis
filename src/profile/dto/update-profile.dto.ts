import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  ValidateIf,
  IsEnum,
  ValidateNested,
} from 'class-validator';
import { PlatformEnum } from '../../auth/platform.enum';
import { UpdateBusinessProfileDto } from '../b2b/dto/update-b2b-profile.dto';
import { UpdateB2CProfileDto } from '../b2c/dto/update-b2c-profile.dto';
import { Type } from 'class-transformer';

export class UpdateProfileDto {
  @IsEnum(PlatformEnum)
  @ApiProperty({
    description: 'The platform type, critical for validation rules',
    example: PlatformEnum.B2C,
  })
  platform: PlatformEnum;

  @ValidateIf((o) => o.platform === PlatformEnum.B2B)
  @Type(() => UpdateBusinessProfileDto)
  @ValidateNested()
  @IsOptional()
  @ApiProperty({
    description: 'The business profile',
    type: UpdateBusinessProfileDto,
  })
  businessProfile?: UpdateBusinessProfileDto;

  @ValidateIf((o) => o.platform === PlatformEnum.B2C)
  @Type(() => UpdateB2CProfileDto)
  @ValidateNested()
  @IsOptional()
  @ApiProperty({
    description: 'The personal profile',
    type: UpdateB2CProfileDto,
  })
  personalProfile?: UpdateB2CProfileDto;
}
