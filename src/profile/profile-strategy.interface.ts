import { EntityManager } from 'typeorm';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { BusinessProfileEntity } from './b2b/entities/b2b-profile.entity';
import { B2CProfileEntity } from './b2c/entities/b2c-profile.entity';
import { ProfileTypes } from './profile-types';
import { UpdateProfileDto } from './dto/update-profile.dto';

export interface ProfileStrategy {
  createProfile(
    profileData: { email?: string; phone?: string },
    userId: string,
    manager?: EntityManager,
  ): Promise<ProfileTypes>;

  getProfile(userId: string): Promise<ProfileTypes | null>;

  updateProfile(
    user: JwtPayload,
    updateData: UpdateProfileDto,
    manager?: EntityManager,
  ): Promise<ProfileTypes>;

  uploadAvatar?(
    file: Express.Multer.File,
    user: JwtPayload,
  ): Promise<ProfileTypes>;
}
