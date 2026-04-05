import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MoneyDetailDto } from '../../../finance/dto/money-detail.dto';

export class CustomPackageCourseInfoDto {
  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  courseFeeId: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => MoneyDetailDto)
  @IsOptional()
  price?: MoneyDetailDto;
}
