import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { B2CProfileEntity } from './entities/b2c-profile.entity';
import { CreateB2CProfileDto } from './dto/create-b2c-profile.dto';
import { UpdateB2CProfileDto } from './dto/update-b2c-profile.dto';
import { UploadAssetsService } from '../../upload-assets/upload-assets.service';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { UserResponseDto } from '../../user/dto/response/user-response.dto';
import { RoleEnum } from '../../user/role.enum';
import { UserService } from '../../user/user.service';

@Injectable()
export class B2CProfileService {
  constructor(
    @InjectRepository(B2CProfileEntity)
    private b2cProfileRepository: Repository<B2CProfileEntity>,

    private uploadAsset: UploadAssetsService,
    private userService: UserService,
  ) {}

  async getProfile(userId: string) {
    return await this.b2cProfileRepository.findOne({
      where: { user: { id: userId } },
      relations: { user: true },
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
      user: { id: userId },
    });
    return await profileRepo.save(ProfileEntityToSave);
  }

  async updateProfileB2C(
    user: JwtPayload,
    updateProfileDto: UpdateB2CProfileDto,
    manager?: EntityManager,
  ) {
    const userId = user.id;
    const entityManager = manager || this.b2cProfileRepository.manager;

    const existingProfile = await this.getUserProfileRecord(
      userId,
      entityManager,
    );

    const updatedProfile = await this.updateUserProfileRecord(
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

  // toUserResponse(profile: B2CProfileEntity, platform: string) {
  //   const userResponse = new UserResponseDto();
  //   userResponse.id = profile.user.id;
  //   userResponse.email = profile.email;
  //   userResponse.phone = profile.phone;

  //   userResponse.name = profile.name;
  //   userResponse.role = (profile.user.role?.name as RoleEnum) || RoleEnum.USER;
  //   userResponse.platform = platform;
  //   userResponse.isProfileCompleted = profile.user.isProfileCompleted;

  //   return userResponse;
  // }
}
