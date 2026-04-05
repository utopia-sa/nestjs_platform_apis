import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional } from "class-validator";

export class MoneyUnitDto{
    @ApiProperty({ default: 0 })
    @IsNumber()
    @IsOptional()
    foreignAmount: number = 0;

    @ApiProperty({ default: 0 })
    @IsNumber()
    @IsOptional()
    sarAmount: number = 0;
}