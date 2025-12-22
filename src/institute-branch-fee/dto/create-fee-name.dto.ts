import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsString, IsUUID } from "class-validator";
import { FeeTypeEnum } from "../enums/fee-type.enum";

export class CreateFeeNameDto {
    @IsEnum(FeeTypeEnum)
    @ApiProperty({
        description: 'type of fee',
        example: 'one time fee'
    }

    )
    feeType: FeeTypeEnum;

    @IsString()
    @ApiProperty({
        description: 'name of the fee based on frequency',
        example: 'registration fee => one time fee'
    }

    )
    name: string;

    @IsString()
    nameAr: string;
}