import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, ValidateIf } from 'class-validator';
import { CreateBusinessProfileDto } from './create-b2b-profile.dto';
import { IsFileData, FileData, HasMimeType } from 'nestjs-formdata-interceptor';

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

  @IsOptional()
  @IsFileData()
  // @HasMimeType(['application/pdf'])
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Company certificate file (PDF only)',
    required: false,
  })
  certificate?: FileData;
}
