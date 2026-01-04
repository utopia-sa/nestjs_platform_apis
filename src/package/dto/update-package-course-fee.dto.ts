import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreatePackageCourseFeeDto } from './create-package-course-fee.dto';
import { IsOptional, IsUUID } from 'class-validator';

export class UpdatePackageCourseFeeDto extends PartialType(
  CreatePackageCourseFeeDto,
) {
  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'package duration map id',
  })
  id?: string;
}
