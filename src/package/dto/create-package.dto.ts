import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePackageDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  nameAr: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  description: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  descriptionAr: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ required: true })
  courseId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  accommodationId: string;
}
