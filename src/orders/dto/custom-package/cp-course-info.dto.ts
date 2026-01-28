import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID, IsNumber } from 'class-validator';

export class CustomPackageCourseInfoDto {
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

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  convertedCourseFeeAmount: number;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  multipliedCourseFeeAmount: number;
}
