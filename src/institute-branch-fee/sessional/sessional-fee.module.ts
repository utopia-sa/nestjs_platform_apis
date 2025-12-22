import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SessionalFeeEntity } from "./entity/sessional-fee.entity";
import { SessionalTypeEntity } from "./entity/sessional-type.entity";
import { SessionalFeeService } from "./sessional-fee.service";
import { SessionalFeeController } from "./sessional-fee.controller";

@Module({
    imports: [TypeOrmModule.forFeature([SessionalFeeEntity, SessionalTypeEntity])],
    providers: [SessionalFeeService],
    controllers: [SessionalFeeController]
})
export class SessionalFeeModule { }