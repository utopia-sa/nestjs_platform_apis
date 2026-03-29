import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, ILike, Repository } from 'typeorm';
import { BusinessProfileEntity } from './entities/b2b-profile.entity';
import { UpdateBusinessProfileDto } from './dto/update-b2b-profile.dto';
import { CreateBusinessProfileDto } from './dto/create-b2b-profile.dto';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { UserService } from '../../user/user.service';

@Injectable()
export class B2BProfileService {
  constructor(
    @InjectRepository(BusinessProfileEntity)
    private businessProfileRepository: Repository<BusinessProfileEntity>,

    private userService: UserService,
  ) {}

  async createProfile(
    profile: Partial<CreateBusinessProfileDto>,
    userId: string,
    manager?: EntityManager,
  ) {
    const profileRepo = manager
      ? manager.getRepository(BusinessProfileEntity)
      : this.businessProfileRepository;

    const ProfileEntityToSave = profileRepo.create({
      ...profile,
      user: { id: userId },
      companyCity: profile.companyCity
        ? { id: profile.companyCity }
        : undefined,
      companyCountry: profile.companyCountry
        ? { id: profile.companyCountry }
        : undefined,
    });
    return await profileRepo.save(ProfileEntityToSave);
  }

  async updateProfileB2B(
    user: JwtPayload,
    updateProfileDto: UpdateBusinessProfileDto,
    manager?: EntityManager,
  ) {
    const userId = user.id;
    const entityManager = manager || this.businessProfileRepository.manager;

    const existingProfile = await this.getUserBusinessProfileRecord(
      userId,
      entityManager,
    );

    const updatedProfile = await this.updateUserBusinessProfileRecord(
      existingProfile.id,
      {
        ...updateProfileDto,
      },
      entityManager,
    );

    await this.userService.updateUser(
      userId,
      { isProfileCompleted: true },
      entityManager,
    );

    return updatedProfile;
  }

  async getUserBusinessProfileRecord(userId: string, manager?: EntityManager) {
    // console.log(userId);
    const profileRepo = manager
      ? manager.getRepository(BusinessProfileEntity)
      : this.businessProfileRepository;

    const existingProfile = await profileRepo.findOne({
      where: { user: { id: userId } },
    });
    if (!existingProfile) {
      throw new HttpException(
        'No profile found for the current user',
        HttpStatus.NOT_FOUND,
      );
    }
    return existingProfile;
  }

  async updateUserBusinessProfileRecord(
    recordId: string,
    updateData: UpdateBusinessProfileDto,
    manager?: EntityManager,
  ) {
    const profileRepo = manager
      ? manager.getRepository(BusinessProfileEntity)
      : this.businessProfileRepository;

    const updatingEntity = profileRepo.create({
      id: recordId,
      ...updateData,
      companyCity: updateData.companyCity
        ? { id: updateData.companyCity }
        : undefined,
      companyCountry: updateData.companyCountry
        ? { id: updateData.companyCountry }
        : undefined,
    });

    return await profileRepo.save(updatingEntity);
  }

  // createPartnerApplication(createDto: CreatePartnerApplicationDto) {
  //   const application = this.partnerRepository.create(createDto);
  //   return this.partnerRepository.save(application);
  // }

  // async findAllPartnerApplications(queryParams: PaginationSearchDto) {
  //   const { searchString, limit, offset } = queryParams;
  //   const [items, total] = await this.partnerRepository.findAndCount({
  //     where: {
  //       instituteName: searchString ? ILike(`%${searchString}%`) : undefined,
  //     },
  //     take: limit,
  //     skip: (offset - 1) * limit,
  //     order: { createdDate: 'DESC' },
  //   });
  //   return new PaginationResponseDto(items, total, items.length, offset);
  // }

  // findOnePartnerApplication(id: string) {
  //   return this.partnerRepository.findOneBy({ id });
  // }

  // async addPartnerApplicationReply(
  //   user: JwtPayload,
  //   applicationId: string,
  //   dto: CreatePartnerApplicationReplyDto,
  // ) {
  //   if (!applicationId)
  //     throw new HttpException(
  //       `Application Id Is Required`,
  //       HttpStatus.BAD_REQUEST,
  //     );

  //   const { id: userId } = user;

  //   const applicationRecord = await this.partnerRepository.findOne({
  //     where: { id: applicationId },
  //     relations: { replies: true },
  //   });

  //   if (!applicationRecord) {
  //     throw new HttpException(
  //       `Partner Application Not Exist`,
  //       HttpStatus.NOT_FOUND,
  //     );
  //   }

  //   const applicationReply = this.partnerReplyRepository.create({
  //     ...dto,
  //     partnerApplication: { id: applicationId },
  //     repliedBy: { id: userId },
  //   });
  //   applicationRecord.isReplied = true;
  //   applicationRecord.replies.push(applicationReply);
  //   return await this.partnerRepository.save(applicationRecord);
  // }
}
