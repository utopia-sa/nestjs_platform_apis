import { IsNull } from 'typeorm';
import { IsEmpty, IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateOneTimeFeeTypeDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'insert the name of the fee type',
        example: 'Registeration fee'
    }
    )
    name: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'أدخل إسم الضريبة بالعربي',
        example: 'رسوم التسجيل'
    })
    nameAr: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'insert the description of the fee',
        example: 'paid once'
    })
    description: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'أدخل وصف الضريبة بالعربي',
        example: 'تدفع مرة واحدة'
    },
    )
    descriptionAr: string;



}