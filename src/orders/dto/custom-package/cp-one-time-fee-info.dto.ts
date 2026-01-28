import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageOneTimeFeeInfoDto {
  @ApiProperty({ type: [String], nullable: true })
  @IsUUID('all', { each: true })
  oneTimeFeeIds?: string[];

  @ApiProperty({ nullable: true })
  @IsNumber()
  oneTimeFeeAmount?: number; // Optional

  @ApiProperty({ nullable: true })
  @IsNumber()
  convertedOneTimeFeeAmount?: number; // Optional

  @ApiProperty({ nullable: true })
  @IsNumber()
  multipliedOneTimeFeeAmount?: number;
}
