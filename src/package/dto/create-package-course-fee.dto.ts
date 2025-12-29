import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreatePackageCourseFeeDto {
  @IsUUID()
  @IsNotEmpty()
  courseFeeId: string;
  // Add any extra fields needed for the relationship here
}
