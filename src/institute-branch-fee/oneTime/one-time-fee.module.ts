import { TypeOrmModule } from "@nestjs/typeorm";
import { OneTimeFeeTypeEntity } from "./entity/one-time-fee-type.entity";
import { OneTimeFeeService } from "./one-time-fee-service";
import { OneTimeFeeController } from "./one-time-fee-controller";
import { Module } from "@nestjs/common";
import { OneTimeFeeEntity } from "./entity/one-time-fee.entity";

@Module({
    imports: [TypeOrmModule.forFeature([OneTimeFeeTypeEntity, OneTimeFeeEntity])],
    providers: [OneTimeFeeService],
    controllers: [OneTimeFeeController]
})
export class OneTimeFeeModule { }