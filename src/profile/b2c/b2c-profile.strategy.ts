import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { B2CProfileEntity } from './entities/b2c-profile.entity';
import { CreateB2CProfileDto } from './dto/create-b2c-profile.dto';
import { UpdateB2CProfileDto } from './dto/update-b2c-profile.dto';
import { UploadAssetsService } from '../../upload-assets/upload-assets.service';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { UserService } from '../../user/user.service';
import { ProfileStrategy } from '../profile-strategy.interface';
import { UpdateProfileDto } from '../dto/update-profile.dto';
import { PlatformEnum } from '../../auth/platform.enum';

@Injectable()
export class B2CProfileStrategy implements ProfileStrategy {
  constructor(
    @InjectRepository(B2CProfileEntity)
    private b2cProfileRepository: Repository<B2CProfileEntity>,

    private uploadAsset: UploadAssetsService,
    private userService: UserService,
  ) {}

  async getProfile(userId: string) {
    return await this.b2cProfileRepository.findOne({
      where: { userPlatform: { user: { id: userId }, platform: { name: PlatformEnum.B2C } } },
      relations: { userPlatform: { user: true }, country: true, city: true },
    });
  }

  async createProfile(
    profile: Partial<CreateB2CProfileDto>,
    userId: string,
    manager?: EntityManager,
  ) {
    const profileRepo = manager
      ? manager.getRepository(B2CProfileEntity)
      : this.b2cProfileRepository;

    const ProfileEntityToSave = profileRepo.create({
      ...profile,
      userPlatform: { 
        user: { id: userId }, 
        platform: { name: PlatformEnum.B2C } 
      } as any,
    });
    return await profileRepo.save(ProfileEntityToSave);
  }

  async updateProfile(
    user: JwtPayload,
    generalProfileDto: UpdateProfileDto,
    manager?: EntityManager,
  ) {
    const updateProfileDto =
      generalProfileDto.personalProfile as UpdateB2CProfileDto;

    const userId = user.id;
    const entityManager = manager || this.b2cProfileRepository.manager;

    const cleanUpdateProfileDto = this.removeIdentifierModificationFromDto(
      user.identifier,
      updateProfileDto,
    );

    const existingProfile = await this.getUserProfileRecord(
      userId,
      entityManager,
    );

    const updatedProfile = await this.updateUserProfileRecord(
      existingProfile.id,
      {
        ...cleanUpdateProfileDto,
      },
      entityManager,
    );

    // await this.userService.updateUser(
    //   userId,
    //   { b2bProfileStatus: ProfileStatusEnum.Completed },
    //   entityManager,
    // );

    return updatedProfile;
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

  async getUserProfileRecord(userId: string, manager?: EntityManager) {
    const profileRepo = manager
      ? manager.getRepository(B2CProfileEntity)
      : this.b2cProfileRepository;

    const existingProfile = await profileRepo.findOne({
      where: { userPlatform: { user: { id: userId }, platform: { name: PlatformEnum.B2C } } },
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
    updateData: Partial<B2CProfileEntity>,
    manager?: EntityManager,
  ) {
    const profileRepo = manager
      ? manager.getRepository(B2CProfileEntity)
      : this.b2cProfileRepository;

    const updatingEntity = profileRepo.create({
      ...updateData,
      id: recordId,
    });

    return await profileRepo.save(updatingEntity);
  }

  async getProfileWithUserCredInfo(identifier: string) {
    return this.b2cProfileRepository.findOne({
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        avatarUrl: true,

        userPlatform: {
          user: {
            id: true,
            identifier: true,
            password: true,
            type: true,
          },
          role: { name: true },
          platform: { name: true },
        },
      },
      where: { userPlatform: { user: { identifier: identifier }, platform: { name: PlatformEnum.B2C } } },
      relations: { userPlatform: { user: true, role: true, platform: true } },
    });
  }

  removeIdentifierModificationFromDto(
    identifier: string,
    updateData: UpdateB2CProfileDto,
  ) {
    if (identifier === updateData.phone) {
      // User logged in with phone, don't allow updating phone
      delete updateData.phone;
    }
    if (identifier === updateData.email) {
      // User logged in with email, don't allow updating email
      delete updateData.email;
    }
    return updateData;
  }
}
