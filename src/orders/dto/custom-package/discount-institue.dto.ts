import { ApiProperty } from "@nestjs/swagger";
import { DiscountPriceInfoDto } from "./discount-base.dto";
import { IsOptional, IsUUID } from "class-validator";

export class CustomPackageInstituteDiscountInfoDto extends DiscountPriceInfoDto{
      @ApiProperty({ nullable: true })
      @IsUUID()
      @IsOptional()
      discountId?: string;
}