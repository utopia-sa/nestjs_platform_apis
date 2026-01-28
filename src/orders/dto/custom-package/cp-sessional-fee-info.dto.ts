import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageSessionalFeeInfoDto {
  @ApiProperty({ type: [String], nullable: true })
  @IsUUID('all', { each: true })
  sessionalFeeIds?: string[];

  @ApiProperty({ nullable: true })
  @IsNumber()
  sessionalFeeAmount?: number; // Optional

  @ApiProperty({ nullable: true })
  @IsNumber()
  convertedSessionalFeeAmount?: number; // Optional

  @ApiProperty({ nullable: true })
  @IsNumber()
  multipliedSessionalFeeAmount?: number;
}
