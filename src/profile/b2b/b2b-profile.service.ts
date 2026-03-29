import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { BusinessProfileEntity } from './entities/b2b-profile.entity';
import { UpdateBusinessProfileDto } from './dto/update-b2b-profile.dto';
import { CreateBusinessProfileDto } from './dto/create-b2b-profile.dto';
import { JwtPayload } from '../../auth/payload/jwt.payload';

@Injectable()
export class B2BProfileService {
  constructor(
    @InjectRepository(BusinessProfileEntity)
    private businessProfileRepository: Repository<BusinessProfileEntity>,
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
}
