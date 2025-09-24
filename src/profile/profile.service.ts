import { Injectable } from '@nestjs/common';
import { ProfileEntity } from './profile.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProfileDto } from './dto/create-profile.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(ProfileEntity)
    private profileRepository: Repository<ProfileEntity>,
  ) {}

  async getProfile(userId: string) {
    return await this.profileRepository.findOne({
      where: { user: { id: userId } },
      relations: { user: true },
    });
  }

  async createProfile(profile: CreateProfileDto, userId: string) {
    const ProfileEntity = this.profileRepository.create({
      ...profile,
      user: { id: userId },
    });
    return await this.profileRepository.save(ProfileEntity);
  }

  async updateProfile(user: JwtPayload, updateProfileDto: UpdateProfileDto) {
    const userId = user.id;
    const existingProfile = await this.profileRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!existingProfile) {
      throw new Error('Crack In The System No Profile for Logged In User');
    }
    // console.log(updateProfileDto);
    const updatingEntity = this.profileRepository.create({
      ...updateProfileDto,
      id: existingProfile?.id,
    });
    // const updatedProfile = Object.assign(existingProfile, updateProfileDto);
    // console.log(updatedProfile);
    return await this.profileRepository.save(updatingEntity);
  }
}
