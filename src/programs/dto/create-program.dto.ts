import {
  IsString,
  IsOptional,
  IsBoolean,
  IsNumber,
  IsNotEmpty,
  IsUUID,
} from 'class-validator';

export class CreateProgramDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  nameAr?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @IsNumber()
  @IsNotEmpty()
  durationInWeeks: number;

  @IsNumber()
  @IsNotEmpty()
  price: number;

  @IsString()
  @IsNotEmpty()
  imgUrl: string;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  serviceId: string;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  instituteBranchId: string;

  @IsBoolean()
  @IsOptional()
  visibility?: boolean;
}
