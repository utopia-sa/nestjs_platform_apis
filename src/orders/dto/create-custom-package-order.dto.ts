import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';

export class CreateCustomPackageOrderDto {
  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  courseFeeId: string;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  courseFeeAmount: number;
  //

  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  durationId: string;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  durationNumberOfWeeks: number;

  //
  @ApiProperty({ nullable: true })
  @IsUUID()
  accommodationId?: string; // Optional, AccommodationEntity

  @ApiProperty({ nullable: true })
  @IsNumber()
  accommodationFeeAmount?: number;

  @ApiProperty({ nullable: true })
  @IsUUID()
  travelInsuranceFeeId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  travelInsuranceFeeAmount?: number; // Optional

  @ApiProperty({ nullable: true })
  @IsUUID()
  airportFeeId?: string;

  @ApiProperty({ nullable: true })
  @IsNumber()
  airportFeeAmount?: number;
}
