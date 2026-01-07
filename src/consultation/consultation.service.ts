import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ConsultationEntity } from "./consultation.entity";
import { Repository, ILike } from "typeorm";
import { CreateConsultationDto } from "./create-consultation.dto";

@Injectable()
export class ConsultationService {
    constructor(@InjectRepository(ConsultationEntity)
    private consultationRep: Repository<ConsultationEntity>) { }

    async addNewConstulation(dto: CreateConsultationDto) {
        const consultation = this.consultationRep.create(dto);
        return await this.consultationRep.save(consultation);
    }

    async getAll(
        limit: number, offset: number, searchString?: string, visibility?: boolean) {
        const [data, totalCount] = await this.consultationRep.findAndCount({
            where: {
                fullName: searchString ? ILike(`% ${searchString} %`) : undefined,
                visibility: visibility
            }
        })
    };
}

// async removeConsultation(id: string){
//     const consultation = await this.consultationRep.findOne(id);

// }

