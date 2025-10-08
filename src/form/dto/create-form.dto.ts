import { IsNotEmpty, IsString } from 'class-validator';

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
  @IsNotEmpty()
  @ApiProperty({
    example: '+201001234567',
    description: 'Phone number of the person',
  })
  phone: string;
}
