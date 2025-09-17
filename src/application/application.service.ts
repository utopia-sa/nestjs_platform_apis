import { Injectable } from '@nestjs/common';
import { CreateApplicationDto } from './dto/create-application.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { ApplicationEntity } from './application.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StatusEnum } from './status.enum';
import { PersonalInfoDto } from './dto/personal.dto';
import { AdditionalInfoDto } from './dto/additional-info.dto';

@Injectable()
export class ApplicationService {
  constructor(
    @InjectRepository(ApplicationEntity)
    private applicationRepository: Repository<ApplicationEntity>,
  ) {}

  buildApplicationPersonalInfo(
    personalInfo: PersonalInfoDto,
    applicationEntity: ApplicationEntity,
  ) {
    applicationEntity.userPhone = personalInfo.userPhone;
    applicationEntity.userLegalName = personalInfo.userLegalName;
    applicationEntity.userEmail = personalInfo.userEmail;
    applicationEntity.nationality = personalInfo.nationality;
    applicationEntity.age = personalInfo.age;
    return applicationEntity;
  }

  buildApplicationAdditionalInfo(
    additionalInfo: AdditionalInfoDto,
    applicationEntity: ApplicationEntity,
  ) {
    applicationEntity.destinationCountry =
      additionalInfo.destinationCountry ?? null;
    applicationEntity.destinationCity = additionalInfo.destinationCity ?? null;
    applicationEntity.courseDuration = additionalInfo.courseDuration ?? null;
    return applicationEntity;
  }

  async createApplication(
    applicationInfo: CreateApplicationDto,
    user: JwtPayload,
  ) {
    const additionalInfo = applicationInfo.additionalInfo;
    const personalInfo = applicationInfo.personalInfo;

    let pendingApplication: ApplicationEntity = new ApplicationEntity();

    pendingApplication = this.buildApplicationPersonalInfo(
      personalInfo,
      pendingApplication,
    );

    pendingApplication = this.buildApplicationAdditionalInfo(
      additionalInfo,
      pendingApplication,
    );
    // pendingApplication = this.applicationRepository.create({
    //   ...applicationInfo,
    //   owner: { id: user.id },
    //   service: { id: applicationInfo.additionalInfo.serviceId },
    //   status: StatusEnum.PENDING,
    // });

    return await this.applicationRepository.save(pendingApplication);
  }

  async getAllApplications() {
    return await this.applicationRepository.find();
  }

  async getPendingApplications() {
    return await this.applicationRepository.find({
      where: { status: StatusEnum.PENDING },
    });
  }
}
