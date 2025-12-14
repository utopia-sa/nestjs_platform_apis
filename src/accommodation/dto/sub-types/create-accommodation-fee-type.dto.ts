import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAccommodationFeeTypeDto {
  @ApiProperty({
    example: 'Placement',
    description:
      'Type of accommodation Fee (e.g., Placement, Deposit, Standard)',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'رسوم التسكين',
    description:
      'نوع رسوم السكن (مثال: رسوم التسكين، الوديعة، الرسوم القياسية)',
  })
  @IsString()
  @IsNotEmpty()
  nameAr: string;

  @ApiProperty({
    example: '',
    description: '',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: '',
    description: '',
  })
  @IsString()
  descriptionAr: string;
}
