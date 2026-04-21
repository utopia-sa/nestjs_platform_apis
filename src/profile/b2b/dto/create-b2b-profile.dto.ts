import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNotEmpty, IsUUID } from 'class-validator';
import { FileData, IsFileData } from 'nestjs-formdata-interceptor';

export class CreateBusinessProfileDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'John Doe',
  })
  name: string;

  // @IsString()
  // @IsOptional()
  // @ApiProperty({
  //   example: 'john@example.com',
  // })
  // email?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '01010101010',
  })
  phone?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Software Engineer',
  })
  jobTitle?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Acme Corp',
  })
  companyName?: string;

  @IsUUID()
  @IsOptional()
  @ApiProperty({
    description: 'UUID of the company country',
    example: 'uuid-here',
  })
  companyCountry?: string;

  @IsUUID()
  @IsOptional()
  @ApiProperty({
    description: 'UUID of the company city',
    example: 'uuid-here',
  })
  companyCity?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '12345',
  })
  companyPostalCode?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '123 Main St',
  })
  companyAddress?: string;

  // @IsFileData()
  // @IsOptional()
  // certificate?: FileData;
}
