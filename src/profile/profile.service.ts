import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { PlatformEnum } from '../auth/platform.enum';
import { ProfileStrategy } from './profile-strategy.interface';
import { B2CProfileStrategy } from './b2c/b2c-profile.strategy';
import { B2BProfileStrategy } from './b2b/b2b-profile.strategy';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { PaginationQueryDto } from 'src/common';

@Injectable()
export class ProfileService {
  private strategies = new Map<PlatformEnum, ProfileStrategy>();

  constructor(
    private readonly b2cStrategy: B2CProfileStrategy,
    private readonly b2bStrategy: B2BProfileStrategy,
  ) {
    this.strategies.set(PlatformEnum.B2C, this.b2cStrategy);
    this.strategies.set(PlatformEnum.B2B, this.b2bStrategy);
  }

  getStrategy(platform: PlatformEnum): ProfileStrategy {
    const strategy = this.strategies.get(platform);
    if (!strategy) {
      throw new HttpException(
        `Profile strategy for platform ${platform} not found`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    return strategy;
  }

  async updateProfile(user: JwtPayload, updateData: UpdateProfileDto) {
    const strategy = this.getStrategy(user.platform as PlatformEnum);
    return strategy.updateProfile(user, updateData);
  }

  async getProfile(user: JwtPayload) {
    const strategy = this.getStrategy(user.platform as PlatformEnum);
    return strategy.getProfile(user.id);
  }

  uploadCompanyCertificates(file: Express.Multer.File, user: JwtPayload) {
    const strategy = this.getStrategy(user.platform as PlatformEnum);

    if (!strategy.uploadCompanyCertificates) {
      throw new HttpException(
        `Company certificates upload not supported for this platform`,
        HttpStatus.BAD_REQUEST,
      );
    }

    return strategy.uploadCompanyCertificates(file, user);
  }

  getAgentsProfiles(queryParams: PaginationQueryDto) {
    return this.b2bStrategy.getAgentsProfiles(queryParams);
  }

  getAgentsProfilesUpdatesPreview(requestId: string) {
    return this.b2bStrategy.getAgentsProfilesUpdatesPreview(requestId);
  }

  getMyProfileUpdateRequestPreview(user: JwtPayload, requestId?: string) {
    return this.b2bStrategy.getMyProfileUpdateRequestPreview(user, requestId);
  }

  getAgentsProfilesUpdates(queryParams: PaginationQueryDto) {
    return this.b2bStrategy.getAgentsProfilesUpdates(queryParams);
  }

  getAgentProfileById(id: string) {
    return this.b2bStrategy.getAgentProfileById(id);
  }

  approveProfileRequest(requestId: string, adminId: string) {
    return this.b2bStrategy.approveProfileRequest(requestId, adminId);
  }

  rejectProfileRequest(requestId: string, reason: string) {
    return this.b2bStrategy.rejectProfileRequest(requestId, reason);
  }

  getProfileHistory(id: string) {
    return this.b2bStrategy.getHistory(id);
  }

  getMyRequests(user: JwtPayload) {
    const { id } = user;
    return this.b2bStrategy.getMyRequests(id);
  }
}
