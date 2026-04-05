import { ApiProperty } from "@nestjs/swagger";
import { IsOptional } from "class-validator";

export class DiscountPriceInfoDto {
  @ApiProperty()
  @IsOptional()
  percentage?: number;

  @ApiProperty()
  @IsOptional()
  foreignAmount?: number;

  @ApiProperty()
  @IsOptional()
  sarAmount?: number;
}