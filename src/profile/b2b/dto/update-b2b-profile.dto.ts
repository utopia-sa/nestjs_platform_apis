import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, ValidateIf } from 'class-validator';
import { CreateBusinessProfileDto } from './create-b2b-profile.dto';

export class UpdateBusinessProfileDto extends PartialType(
  CreateBusinessProfileDto,
) {
  @ApiProperty({ example: 'United States' })
  @IsString()
  @IsOptional()
  @ValidateIf((o) => !!o.companyCountry)
  @IsNotEmpty()
  companyCountryName?: string;

  @ApiProperty({ example: 'New York' })
  @IsString()
  @IsOptional()
  @ValidateIf((o) => !!o.companyCity)
  @IsNotEmpty()
  companyCityName?: string;

  @IsOptional()
  certificateUrl?: string;

  @IsOptional()
  certificateId?: string;
}
