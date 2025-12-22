import { IsNumber, IsUUID } from "class-validator";

export class CreateOneTimeFeeDto {
    @IsNumber()
    amount: number;

    @IsUUID()
    typeId: string;

    @IsUUID()
    currencyId: string;

    @IsUUID()
    instituteBranchId: string;

}