import { IsNull } from 'typeorm';
import { IsEmpty, IsNotEmpty, IsString } from "class-validator";

export class CreateOneTimeFeeTypeDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    nameAr: string;

    @IsString()
    @IsEmpty()
    description: string;

    @IsString()
    @IsEmpty()
    descriptionAr: string;



}