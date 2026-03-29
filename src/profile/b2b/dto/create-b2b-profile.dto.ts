import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateBusinessProfileDto {
  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Job Title',
  })
  name: string;

  @IsString()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Job Title',
  })
  jobTitle: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Company Name',
  })
  companyName: string;

  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: 'Company Country',
  })
  companyCountry: string;

  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: 'Company City',
  })
  companyCity: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Company Postal Code',
  })
  companyPostalCode: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Company Address',
  })
  companyAddress: string;
}
