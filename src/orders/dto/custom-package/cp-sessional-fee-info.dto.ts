import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber } from 'class-validator';

export class CustomPackageSessionalFeeInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  SessionalFeeId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  SessionalFeeAmount?: number; // Optional
}
