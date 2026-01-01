import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreatePackageCourseFeeDto {
  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  durationId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  courseFeeId: string;
}
