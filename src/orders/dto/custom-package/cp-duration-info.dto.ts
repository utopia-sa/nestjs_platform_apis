import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CustomPackageDurationInfoDto {
  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  durationNumberOfWeeks: number;
}
