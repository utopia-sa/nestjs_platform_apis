import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ProfileEntity } from './entities/b2c-profile.entity';
import { BusinessProfileEntity } from './entities/b2b-profile.entity';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProfileDto } from './dto/create-b2c-profile.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { UpdateProfileDto } from './dto/update/update-b2c-profile.dto';
import { UploadAssetsService } from '../upload-assets/upload-assets.service';
import { UserResponseDto } from '../user/dto/response/user-response.dto';
import { RoleEnum } from '../user/role.enum';
import { UpdateBusinessProfileDto } from './dto/update/update-b2b-profile.dto';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(ProfileEntity)
    private profileRepository: Repository<ProfileEntity>,

    @InjectRepository(BusinessProfileEntity)
    private businessProfileRepository: Repository<BusinessProfileEntity>,

    private uploadAsset: UploadAssetsService,
  ) {}

  async getProfile(userId: string) {
    return await this.profileRepository.findOne({
      where: { user: { id: userId } },
      relations: { user: true },
    });
  }

  async createProfile(
    profile: Partial<CreateProfileDto>,
    userId: string,
    manager?: EntityManager,
  ) {
    const profileRepo = manager
      ? manager.getRepository(ProfileEntity)
      : this.profileRepository;

    const ProfileEntityToSave = profileRepo.create({
      ...profile,
      user: { id: userId },
    });
    return await profileRepo.save(ProfileEntityToSave);
  }

  async updateProfileB2B(
    user: JwtPayload,
    updateProfileDto: UpdateBusinessProfileDto,
  ) {
    const userId = user.id;

    const existingProfile = await this.getUserBusinessProfileRecord(userId);

    return await this.updateUserBusinessProfileRecord(existingProfile.id, {
      ...updateProfileDto,
    });
  }

  async updateProfileB2C(user: JwtPayload, updateProfileDto: UpdateProfileDto) {
    const userId = user.id;

    const existingProfile = await this.getUserProfileRecord(userId);

    return await this.updateUserProfileRecord(existingProfile.id, {
      ...updateProfileDto,
    });
  }

  async uploadAvatar(file: Express.Multer.File, user: JwtPayload) {
    const userId = user.id;

    const uploadedAsset = await this.uploadAsset.uploadAvatar(file, userId);

    const existingProfile = await this.getUserProfileRecord(userId);

    return await this.updateUserProfileRecord(existingProfile.id, {
      avatar: uploadedAsset,
      avatarUrl: uploadedAsset.url,
    });
  }

  async getUserProfileRecord(userId: string) {
    const existingProfile = await this.profileRepository.findOne({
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

  async getUserBusinessProfileRecord(userId: string) {
    const existingProfile = await this.businessProfileRepository.findOne({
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

  async updateUserProfileRecord(
    recordId: string,
    updateData: Partial<ProfileEntity>,
  ) {
    const updatingEntity = this.profileRepository.create({
      ...updateData,
      id: recordId,
    });

    return await this.profileRepository.save(updatingEntity);
  }

  async updateUserBusinessProfileRecord(
    recordId: string,
    updateData: Partial<BusinessProfileEntity>,
  ) {
    const updatingEntity = this.businessProfileRepository.create({
      ...updateData,
      id: recordId,
    });

    return await this.businessProfileRepository.save(updatingEntity);
  }

  async getProfileWithUserCredInfo(identifier: string) {
    return this.profileRepository.findOne({
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        avatarUrl: true,

        user: {
          id: true,
          identifier: true,
          password: true,
          type: true,
          role: { name: true },
          platform: { name: true },
        },
      },
      where: { user: { identifier: identifier } },
      relations: { user: { role: true, platform: true } },
    });
  }

  toUserResponse(profile: ProfileEntity, platform: string) {
    const userResponse = new UserResponseDto();
    userResponse.id = profile.user.id;
    userResponse.email = profile.email;
    userResponse.phone = profile.phone;

    userResponse.name = profile.name;
    userResponse.role = (profile.user.role?.name as RoleEnum) || RoleEnum.USER;
    userResponse.platform = platform;

    return userResponse;
  }
}
