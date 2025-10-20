import { IsNotEmpty, IsString, Length } from 'class-validator';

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
  @Length(2, 3) // Assuming ISO codes are 2 or 3 characters long
  @ApiProperty({
    description: 'The ISO code of the nationality',
    example: 'US', // Provide an example value
  })
  nationalityIso: string;

  @IsString()
  @ApiProperty({
    description: 'Type of admission Id',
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
