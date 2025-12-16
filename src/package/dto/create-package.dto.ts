import { IsArray, IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreatePackageDto {

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsNotEmpty()
    branch: string;

    @IsString()
    @IsNotEmpty()
    course: string;

    @IsString()
    @IsNotEmpty()
    accommodation: string;
}
