import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreatePackageCourseFeeDto {
  @IsUUID()
  @IsNotEmpty()
  courseFeeId: string;
}
