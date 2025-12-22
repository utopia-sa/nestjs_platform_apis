import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateSessionalFeeTypeDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'sessional fee',
        example: 'summer supplement fee'
    })
    name: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'ضريبة سيشنال',
        example: 'ضريبة مستلزمات الصيف'
    })
    nameAr: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'what the fee for',
        example: 'this fee is to cover your supplements like ..'
    })
    description: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'وصف الضريبة',
        example: 'هذه الضريبة لتغطية إحتياجات الإضافية'
    })
    descriptionAr: string;
}