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
import { BusinessProfileHistoryEntity } from './entities/b2b-profile-history.entity';
import { AgentProfileUpdateDto } from './dto/responses/agent-profiles-updates.dto';
import { mapAgentProfileUpdates } from './utils/map-agent-profile-update.util';

@Injectable()
export class B2BProfileStrategy implements ProfileStrategy {
  constructor(
    @InjectRepository(BusinessProfileEntity)
    private businessProfileRepository: Repository<BusinessProfileEntity>,

    @InjectRepository(BusinessProfileHistoryEntity)
    private historyRepository: Repository<BusinessProfileHistoryEntity>,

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
    const savedProfile = await profileRepo.save(ProfileEntityToSave);

    await this.logHistory(
      savedProfile,
      ProfileStatusEnum.INIT,
      userId,
      'Initial profile creation',
      undefined,
      manager,
      'account',
      null,
      'Profile created',
    );

    return savedProfile;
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

    if (
      existingProfile.status !== ProfileStatusEnum.INIT &&
      existingProfile.status !== ProfileStatusEnum.REJECTED
    ) {
      throw new HttpException(
        'Profile already submitted or approved',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Calculate dynamic diff between existing profile and incoming DTO
    const diff = this.getDynamicDiff(existingProfile, updateProfileDto);

    // If there's an existing pendingData, merge the new diff
    // We only need the new values for pendingData
    const diffValuesonly = Object.keys(diff).reduce((acc, key) => {
      acc[key] = diff[key].newValue;
      return acc;
    }, {});

    const mergedPendingData = {
      ...(existingProfile.pendingData || {}),
      ...diffValuesonly,
    };

    const updatedProfile = await this.updateUserBusinessProfileRecord(
      existingProfile.id,
      {
        status: ProfileStatusEnum.UPDATED,
        pendingData: mergedPendingData,
        rejectionReason: null,
      } as Partial<BusinessProfileEntity>,
      entityManager,
    );

    // Initial summary log with snapshot
    await this.logHistory(
      updatedProfile,
      ProfileStatusEnum.UPDATED,
      user.id,
      'Submitted profile changes',
      mergedPendingData,
      entityManager,
    );

    // Detailed field-level logs
    await this.logFieldLevelChanges(
      existingProfile,
      diffValuesonly,
      ProfileStatusEnum.UPDATED,
      user.id,
      entityManager,
    );

    return updatedProfile;
  }

  private getDynamicDiff(existing: any, update: any): any {
    const diff = {};
    for (const key of Object.keys(update)) {
      const newValue = update[key];
      if (newValue === undefined) continue;

      let oldValue: any;

      // Handle relations (Entity has object with ID, DTO has UUID string)
      if (
        existing[key] &&
        typeof existing[key] === 'object' &&
        existing[key].id
      ) {
        oldValue = existing[key].id;
      } else {
        oldValue = existing[key];
      }

      if (oldValue !== newValue) {
        diff[key] = { oldValue, newValue };
      }
    }
    return diff;
  }

  async getUserBusinessProfileRecord(userId: string, manager?: EntityManager) {
    const profileRepo = manager
      ? manager.getRepository(BusinessProfileEntity)
      : this.businessProfileRepository;

    const existingProfile = await profileRepo.findOne({
      where: {
        user: { id: userId },
      },
      relations: {
        companyCountry: true,
        companyCity: true,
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

    const pendingData = existingProfile.pendingData || {};
    pendingData.certificateId = uploadedAsset.id;
    pendingData.certificateUrl = uploadedAsset.url;

    const updatedProfile = await this.updateUserBusinessProfileRecord(
      existingProfile.id,
      {
        pendingData,
        status: ProfileStatusEnum.UPDATED,
      },
    );

    // Initial summary log
    await this.logHistory(
      updatedProfile,
      ProfileStatusEnum.UPDATED,
      user.id,
      'Uploaded new certificate',
      pendingData,
    );

    // Detailed log for the certificate change
    await this.logFieldLevelChanges(
      existingProfile,
      { certificateId: uploadedAsset.id },
      ProfileStatusEnum.UPDATED,
      user.id,
    );

    return updatedProfile;
  }

  async getAgentsProfilesUpdatesPreview(id: string) {
    const history = await this.historyRepository.findOne({
      where: { id },
      relations: {
        businessProfile: {
          companyCity: true,
          companyCountry: true,
          certificate: true,
          user: true,
        },
      },
    });

    if (!history) {
      throw new HttpException('History record not found', HttpStatus.NOT_FOUND);
    }

    const profile = history.businessProfile;
    const snapshot = history.snapshot;

    if (!snapshot) {
      return profile;
    }

    // Map snapshot fields to profile, handling relations specially
    const pendingData = snapshot as any;

    return {
      ...profile,
      ...pendingData,
      id: profile.id, // Ensure ID is preserved
      companyCity: pendingData.companyCity
        ? ({ id: pendingData.companyCity } as any)
        : profile.companyCity,
      companyCountry: pendingData.companyCountry
        ? ({ id: pendingData.companyCountry } as any)
        : profile.companyCountry,
      certificate: pendingData.certificateId
        ? ({ id: pendingData.certificateId } as any)
        : profile.certificate,
      certificateUrl: pendingData.certificateUrl || profile.certificateUrl,
    } as BusinessProfileEntity;
  }

  async getAgentsProfiles(queryParams: PaginationQueryDto) {
    const { limit, offset } = queryParams;
    const [items, total] = await this.businessProfileRepository.findAndCount({
      relations: {
        user: true,
        companyCountry: true,
        companyCity: true,
        history: true,
      },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getAgentsProfilesUpdates(queryParams: PaginationQueryDto) {
    const { limit, offset } = queryParams;
    const [items, total] = await this.historyRepository.findAndCount({
      relations: {
        businessProfile: {
          companyCity: true,
          companyCountry: true,
        },
      },
      where: { status: ProfileStatusEnum.UPDATED },
      take: limit,
      skip: (offset - 1) * limit,
    });

    const mappedItems: AgentProfileUpdateDto[] = mapAgentProfileUpdates(items);

    return new PaginationResponseDto(mappedItems, total, items.length, offset);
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

  async approveProfile(id: string, adminId: string) {
    const profile = await this.businessProfileRepository.findOne({
      where: { id },
      relations: {
        companyCity: true,
        companyCountry: true,
        certificate: true,
      },
    });

    if (!profile) {
      throw new HttpException('Profile not found', HttpStatus.NOT_FOUND);
    }

    if (!profile.pendingData) {
      throw new HttpException(
        'No pending changes to approve',
        HttpStatus.BAD_REQUEST,
      );
    }

    const pendingData = profile.pendingData as any;

    const updatedProfile = await this.businessProfileRepository.save({
      ...profile,
      ...pendingData,
      id: profile.id, // Ensure ID is preserved
      companyCity: pendingData.companyCity
        ? ({ id: pendingData.companyCity } as any)
        : profile.companyCity,
      companyCountry: pendingData.companyCountry
        ? ({ id: pendingData.companyCountry } as any)
        : profile.companyCountry,
      certificate: pendingData.certificateId
        ? ({ id: pendingData.certificateId } as any)
        : profile.certificate,
      certificateUrl: pendingData.certificateUrl || profile.certificateUrl,
      status: ProfileStatusEnum.APPROVED,
      isApproved: true,
      approvedBy: { id: adminId } as any,
      rejectionReason: null,
      pendingData: null,
    } as any);

    await this.logFieldLevelChanges(
      profile,
      pendingData,
      ProfileStatusEnum.APPROVED,
      adminId,
    );

    return updatedProfile;
  }

  private async logFieldLevelChanges(
    currentProfile: BusinessProfileEntity,
    changes: any,
    status: ProfileStatusEnum,
    performedByUserId: string,
    manager?: EntityManager,
  ) {
    const fieldNameMap = {
      name: 'Full name',
      phone: 'Phone',
      email: 'Email',
      jobTitle: 'Role',
      companyName: 'Company Name',
      companyAddress: 'Location',
      companyPostalCode: 'Postal Code',
      companyCountry: 'Country',
      companyCity: 'City',
      certificateId: 'Certificate',
    };

    for (const key of Object.keys(changes)) {
      const newValue = changes[key];
      const label = fieldNameMap[key] || key;

      let oldValue: any;
      let displayOldValue: any;
      let displayNewValue: any = newValue;

      // Check if it's a relation field (companyCountry, companyCity, certificateId)
      const relationKey = key.replace('Id', '');
      const isRelation =
        currentProfile[relationKey] &&
        typeof currentProfile[relationKey] === 'object';

      if (isRelation) {
        oldValue = currentProfile[relationKey]?.id || null;
        // Try to get a display name if available, otherwise use ID
        displayOldValue =
          currentProfile[relationKey]?.name ||
          currentProfile[relationKey]?.url ||
          oldValue;
      } else {
        oldValue = currentProfile[key];
        displayOldValue = oldValue;
      }

      if (oldValue !== newValue) {
        await this.logHistory(
          currentProfile,
          status,
          performedByUserId,
          `${label} changed from ${displayOldValue} to ${displayNewValue}`,
          undefined,
          manager,
          label,
          displayOldValue,
          displayNewValue,
        );
      }
    }
  }

  async rejectProfile(id: string, reason: string | null, adminId?: string) {
    const profile = await this.businessProfileRepository.findOne({
      where: { id },
    });

    if (!profile) {
      throw new HttpException('Profile not found', HttpStatus.NOT_FOUND);
    }

    const updatedProfile = await this.businessProfileRepository.save({
      ...profile,
      status: ProfileStatusEnum.REJECTED,
      isApproved: false,
      rejectionReason: reason,
    });

    await this.logHistory(
      updatedProfile,
      ProfileStatusEnum.REJECTED,
      adminId,
      reason,
      profile.pendingData,
    );

    return updatedProfile;
  }

  async getHistory(profileId: string) {
    return await this.historyRepository.find({
      where: { businessProfile: { id: profileId } },
      relations: { performedBy: true },
      order: { createdDate: 'DESC' },
    });
  }

  private async logHistory(
    profile: BusinessProfileEntity,
    status: ProfileStatusEnum,
    performedByUserId?: string,
    reason?: string | null,
    snapshot?: any,
    manager?: EntityManager,
    fieldName?: string,
    oldValue?: any,
    newValue?: any,
  ) {
    const historyRepo = manager
      ? manager.getRepository(BusinessProfileHistoryEntity)
      : this.historyRepository;

    const historyRecord = historyRepo.create({
      businessProfile: { id: profile.id } as any,
      status,
      performedBy: performedByUserId
        ? ({ id: performedByUserId } as any)
        : null,
      reason,
      snapshot,
      fieldName,
      oldValue,
      newValue,
    });

    await historyRepo.save(historyRecord);
  }
}
