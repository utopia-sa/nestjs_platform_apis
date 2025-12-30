import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAirPortFeeTypeDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'Name of the airport fee type',
        example: 'Airport Pickup',
    })
    name: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        description: 'Arabic name of the airport fee type',
        example: 'استقبال من المطار',
    })
    nameAr: string;

    @IsString()
    @ApiProperty({
        description: 'Description of the airport fee type',
        example: 'Transfer from airport to accommodation',
        required: false,
    })
    description?: string;

    @IsString()
    @ApiProperty({
        description: 'Arabic description of the airport fee type',
        example: 'نقل من المطار إلى السكن',
        required: false,
    })
    descriptionAr?: string;
}