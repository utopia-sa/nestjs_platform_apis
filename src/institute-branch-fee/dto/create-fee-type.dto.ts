import { IsEnum, IsString } from "class-validator";
import { FeeTypeEnum } from "../enums/fee-type.enum";
import { ApiProperty } from "@nestjs/swagger";

export class CreateFeeTypeDto {
    @ApiProperty({ description: 'type of fee from {one type fee, seasonal fee, travel insurance fee, airport transfer fee and discount}' })
    @IsEnum(FeeTypeEnum)
    type: FeeTypeEnum;

    @ApiProperty({ description: 'description of the fee' })
    @IsString()
    description: string;

    @ApiProperty({ description: ' الوصف بالعربي' })
    @IsString()
    descriptionAr: string;
}
