import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreatePackageCourseFeeDto {
  @IsUUID()
  @IsNotEmpty()
  durationId: string;

  @IsUUID()
  @IsNotEmpty()
  courseFeeId: string;
}
