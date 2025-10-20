import { IsNotEmpty, IsString, IsUUID, Length } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateFormDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Mostafa Elsaeed',
    description: 'person name',
  })
  fullName: string;

  @IsString()
  @IsUUID()
  @ApiProperty({
    description: 'The ID of the country you belong to',
    example: '0ead8dd2-fa2a-4d51-8075-6eef717ab255',
  })
  nationalityId: string;

  @IsString()
  @ApiProperty({
    description: 'Type of admission Id',
    example: '083fb761-e291-48c6-b47e-fe7eba8810f7',
  })
  admissionId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '+201001234567',
    description: 'Phone number of the person',
  })
  phone: string;
}
