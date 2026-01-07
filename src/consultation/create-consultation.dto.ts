import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreateConsultationDto {

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    fullName: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    phoneNumber: string;

    @IsNotEmpty()
    @IsUUID()
    @ApiProperty()
    categoryId: string;
}