import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  isString,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class PersonalInfoDto {
  @IsString()
  @IsNotEmpty()
  userLegalName: string;

  @IsEmail()
  @IsNotEmpty()
  userEmail: string;

  //   @IsPhoneNumber()
  @IsNotEmpty()
  @IsString()
  userPhone: string;

  @IsInt()
  @Min(8, { message: 'Age must be at least 8' })
  @Max(50, { message: 'Age must be at most 50' })
  @IsOptional()
  age: number;

  @IsString()
  @IsOptional()
  nationality: string;

  @IsString()
  address: string;
}
