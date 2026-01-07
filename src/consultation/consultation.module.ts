import { Module } from "@nestjs/common";
import { ConsultationController } from "./consultation.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConsultationEntity } from "./consultation.entity";
import { ConsultationService } from "./consultation.service";


@Module({
    imports: [TypeOrmModule.forFeature([ConsultationEntity])],
    controllers: [ConsultationController],
    providers: [ConsultationService]

})

export class ConsultationModule { }