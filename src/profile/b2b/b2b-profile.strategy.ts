import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { BusinessProfileEntity } from './entities/b2b-profile.entity';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { UserService } from '../../user/user.service';
import { ProfileStrategy } from '../profile-strategy.interface';
import { CreateBusinessProfileDto } from './dto/create-b2b-profile.dto';
import { UpdateBusinessProfileDto } from './dto/update-b2b-profile.dto';
import { UpdateProfileDto } from '../dto/update-profile.dto';
import { UploadAssetsService } from 'src/upload-assets/upload-assets.service';
import { ProfileStatusEnum } from './profile-status.enum';
import { PaginationQueryDto, PaginationResponseDto } from 'src/common';

@Injectable()
export class B2BProfileStrategy implements ProfileStrategy {
  constructor(
    @InjectRepository(BusinessProfileEntity)
    private businessProfileRepository: Repository<BusinessProfileEntity>,

    private uploadAsset: UploadAssetsService,
    private userService: UserService,
  ) {}

  async createProfile(
    profileData: { email?: string; phone?: string },
    userId: string,
    manager?: EntityManager,
  ) {
    const profileRepo = manager
      ? manager.getRepository(BusinessProfileEntity)
      : this.businessProfileRepository;

    const ProfileEntityToSave = profileRepo.create({
      ...profileData,
      user: { id: userId },
    });
    return await profileRepo.save(ProfileEntityToSave);
  }

  async getProfile(userId: string) {
    return await this.businessProfileRepository.findOne({
      where: {
        user: { id: userId },
      },
      relations: {
        user: true,
        companyCountry: true,
        companyCity: true,
      },
    });
  }

  async updateProfile(
    user: JwtPayload,
    generalProfileDto: UpdateProfileDto,
    manager?: EntityManager,
  ) {
    const updateProfileDto =
      generalProfileDto.businessProfile as UpdateBusinessProfileDto;
    const userId = user.id;
    const entityManager = manager || this.businessProfileRepository.manager;

    const existingProfile = await this.getUserBusinessProfileRecord(
      userId,
      entityManager,
    );

    if (existingProfile.status != ProfileStatusEnum.Init) {
      throw new HttpException(
        'Profile already submitted',
        HttpStatus.BAD_REQUEST,
      );
    }

    const updatedProfile = await this.updateUserBusinessProfileRecord(
      existingProfile.id,
      {
        ...updateProfileDto,
        companyCity: updateProfileDto.companyCity
          ? { id: updateProfileDto.companyCity }
          : undefined,
        companyCountry: updateProfileDto.companyCountry
          ? { id: updateProfileDto.companyCountry }
          : undefined,
        status: ProfileStatusEnum.Pending,
      } as Partial<BusinessProfileEntity>,
      entityManager,
    );

    return updatedProfile;
  }

  async getUserBusinessProfileRecord(userId: string, manager?: EntityManager) {
    const profileRepo = manager
      ? manager.getRepository(BusinessProfileEntity)
      : this.businessProfileRepository;

    const existingProfile = await profileRepo.findOne({
      where: {
        user: { id: userId },
      },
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
    updatedData: Partial<BusinessProfileEntity>,
    manager?: EntityManager,
  ) {
    const profileRepo = manager
      ? manager.getRepository(BusinessProfileEntity)
      : this.businessProfileRepository;

    const updatingEntity = profileRepo.create({
      id: recordId,
      ...updatedData,
    });

    return await profileRepo.save(updatingEntity);
  }

  async uploadCompanyCertificates(file: Express.Multer.File, user: JwtPayload) {
    const userId = user.id;
    const uploadedAsset = await this.uploadAsset.uploadCompanyCertificates(
      file,
      userId,
    );
    const existingProfile = await this.getUserBusinessProfileRecord(userId);
    return await this.updateUserBusinessProfileRecord(existingProfile.id, {
      certificate: uploadedAsset,
      certificateUrl: uploadedAsset.url,
    });
  }

  async getAgentsProfiles(queryParams: PaginationQueryDto) {
    const { limit, offset } = queryParams;
    const [items, total] = await this.businessProfileRepository.findAndCount({
      select: {
        id: true,
        name: true,
        companyName: true,
        companyCountry: true,
        companyCity: true,
        isApproved: true,
      },
      relations: {
        user: true,
        companyCountry: true,
        companyCity: true,
      },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getAgentProfileById(id: string) {
    const profile = await this.businessProfileRepository.findOne({
      where: { id },
      relations: {
        user: true,
        companyCountry: true,
        companyCity: true,
        certificate: true,
        approvedBy: true,
      },
    });

    if (!profile) {
      throw new HttpException('Agent profile not found', HttpStatus.NOT_FOUND);
    }

    return profile;
  }
}
