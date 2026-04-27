import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository, In, Not } from 'typeorm';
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
import { ProfileChangeRequestEntity } from './entities/profile-change-request.entity';
import { ProfileChangeFieldEntity } from './entities/profile-change-field.entity';
import { CompanyEntity } from './entities/company.entity';
import { AgentProfileUpdateDto } from './dto/responses/agent-profiles-updates.dto';
import { mapAgentProfileUpdates } from './utils/map-agent-profile-update.util';
import { mapProfileUpdateRequestToProfileShape } from './utils/map-profile-update-request-to-profile.util';

@Injectable()
export class B2BProfileStrategy implements ProfileStrategy {
  constructor(
    @InjectRepository(BusinessProfileEntity)
    private businessProfileRepository: Repository<BusinessProfileEntity>,

    @InjectRepository(ProfileChangeRequestEntity)
    private changeRequestRepository: Repository<ProfileChangeRequestEntity>,

    @InjectRepository(ProfileChangeFieldEntity)
    private changeFieldRepository: Repository<ProfileChangeFieldEntity>,

    @InjectRepository(CompanyEntity)
    private companyRepository: Repository<CompanyEntity>,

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

    const companyRepo = manager
      ? manager.getRepository(CompanyEntity)
      : this.companyRepository;

    const company = await companyRepo.save(companyRepo.create({}));

    const ProfileEntityToSave = profileRepo.create({
      ...profileData,
      user: { id: userId },
      company: { id: company.id },
    });
    const savedProfile = await profileRepo.save(ProfileEntityToSave);
    savedProfile.company = company;

    await this.logHistory(
      savedProfile,
      ProfileStatusEnum.INIT,
      userId,
      'Initial profile creation',
      undefined,
      manager,
      undefined,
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
        company: {
          country: true,
          city: true,
          certificate: true,
        },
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
      existingProfile.status === ProfileStatusEnum.INIT_UPDATE ||
      existingProfile.status === ProfileStatusEnum.UPDATE
    ) {
      throw new HttpException(
        'Profile already updating just wait for admin response ',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (updateProfileDto.certificate) {
      const uploadedAsset = await this.uploadAsset.uploadCompanyCertificates(
        {
          buffer: updateProfileDto.certificate.buffer,
          originalname: updateProfileDto.certificate.originalFileName,
          mimetype: updateProfileDto.certificate.mimetype as string,
          size: updateProfileDto.certificate.fileSize,
          encoding: updateProfileDto.certificate.encoding,
        } as Express.Multer.File,
        userId,
      );
      updateProfileDto.certificateId = uploadedAsset.id;
      updateProfileDto.certificateUrl = uploadedAsset.url;
    }

    // Delete the file object from DTO before calculating diff to avoid comparing it
    delete (updateProfileDto as any).certificate;

    // Calculate dynamic diff between existing profile and incoming DTO
    const diff = this.getDynamicDiff(existingProfile, updateProfileDto);

    // Check if the user has ever had an approved request
    // const hasBeenAccepted = await entityManager
    //   .getRepository(ProfileChangeRequestEntity)
    //   .exists({
    //     where: {
    //       businessProfile: { id: existingProfile.id },
    //       status: ProfileStatusEnum.APPROVED,
    //     },
    //   });
    const hasBeenAccepted = await this.changeRequestRepository.exists({
      where: {
        businessProfile: { id: existingProfile.id },
        status: ProfileStatusEnum.APPROVED,
      },
    });

    const targetStatus = hasBeenAccepted
      ? ProfileStatusEnum.UPDATE
      : ProfileStatusEnum.INIT_UPDATE;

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
        status: targetStatus,
        pendingData: mergedPendingData,
      } as Partial<BusinessProfileEntity>,
      entityManager,
    );

    // Initial summary log with snapshot
    const request = await this.logHistory(
      updatedProfile,
      targetStatus,
      user.id,
      'Submitted profile changes',
      mergedPendingData,
      entityManager,
      this.extractProfileSnapshot(existingProfile),
    );

    // Detailed field-level logs
    await this.logFieldLevelChanges(
      request,
      existingProfile,
      diffValuesonly,
      entityManager,
    );

    return updatedProfile;
  }

  private getDynamicDiff(existing: BusinessProfileEntity, update: any): any {
    const diff = {};
    const existingFlat = this.extractProfileSnapshot(existing);

    for (const key of Object.keys(update)) {
      const newValue = update[key];
      if (newValue === undefined) continue;

      const oldValue = existingFlat[key];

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
        company: {
          country: true,
          city: true,
          certificate: true,
        },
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

    // Check if the user has ever had an approved request
    const hasBeenAccepted = await this.changeRequestRepository.exists({
      where: {
        businessProfile: { id: existingProfile.id },
        status: ProfileStatusEnum.APPROVED,
      },
    });

    const targetStatus = hasBeenAccepted
      ? ProfileStatusEnum.UPDATE
      : ProfileStatusEnum.INIT_UPDATE;

    const pendingData = existingProfile.pendingData || {};
    pendingData.certificateId = uploadedAsset.id;
    pendingData.certificateUrl = uploadedAsset.url;

    const updatedProfile = await this.updateUserBusinessProfileRecord(
      existingProfile.id,
      {
        pendingData,
        status: targetStatus,
      },
    );

    // Initial summary log
    const request = await this.logHistory(
      updatedProfile,
      targetStatus,
      user.id,
      'Uploaded new certificate',
      pendingData,
      undefined,
      this.extractProfileSnapshot(existingProfile),
    );

    // Detailed log for the certificate change
    await this.logFieldLevelChanges(request, existingProfile, {
      certificateId: uploadedAsset.id,
    });

    return updatedProfile;
  }

  async getAgentsProfilesUpdatesPreview(requestId: string) {
    const request = await this.changeRequestRepository.findOne({
      where: { id: requestId },
      relations: {
        businessProfile: {
          company: {
            city: true,
            country: true,
            certificate: true,
          },
          user: true,
        },
        fields: true,
      },
    });

    if (!request) {
      throw new HttpException(
        'Profile change request not found',
        HttpStatus.NOT_FOUND,
      );
    }

    return mapProfileUpdateRequestToProfileShape(request);
  }

  async getMyProfileUpdateRequestPreview(user: JwtPayload, requestId?: string) {
    const { id } = user;

    if (!requestId) {
      return await this.getUserBusinessProfileRecord(id);
    }

    const request = await this.changeRequestRepository.findOne({
      where: { id: requestId, businessProfile: { user: { id } } },
      relations: {
        businessProfile: {
          company: {
            city: true,
            country: true,
            certificate: true,
          },
          user: true,
        },
        fields: true,
      },
    });

    if (!request) {
      throw new HttpException(
        'Profile change request not found',
        HttpStatus.NOT_FOUND,
      );
    }

    return mapProfileUpdateRequestToProfileShape(request);
  }

  async getAgentsProfiles(queryParams: PaginationQueryDto) {
    const { limit, offset } = queryParams;
    const [items, total] = await this.businessProfileRepository.findAndCount({
      relations: {
        user: true,
        company: {
          country: true,
          city: true,
        },
        changeRequests: true,
      },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getAgentsProfilesUpdates(queryParams: PaginationQueryDto) {
    const { limit, offset } = queryParams;
    const [items, total] = await this.changeRequestRepository.findAndCount({
      relations: {
        businessProfile: {
          company: {
            city: true,
            country: true,
          },
          user: true,
        },
      },
      where: { status: Not(ProfileStatusEnum.INIT) },
      take: limit,
      skip: (offset - 1) * limit,
      order: {
        createdDate: 'DESC',
      },
    });

    console.log(items);

    const mappedItems: AgentProfileUpdateDto[] = mapAgentProfileUpdates(items);

    // console.log(mappedItems);

    return new PaginationResponseDto(mappedItems, total, items.length, offset);
  }

  async getAgentProfileById(id: string) {
    const profile = await this.businessProfileRepository.findOne({
      where: { id },
      relations: {
        user: true,
        company: {
          country: true,
          city: true,
          certificate: true,
        },
        approvedBy: true,
      },
    });

    if (!profile) {
      throw new HttpException('Agent profile not found', HttpStatus.NOT_FOUND);
    }

    return profile;
  }

  async approveProfileRequest(requestId: string, adminId: string) {
    const request = await this.changeRequestRepository.findOne({
      where: { id: requestId },
      relations: {
        businessProfile: {
          company: {
            city: true,
            country: true,
            certificate: true,
          },
        },
      },
    });

    if (!request) {
      throw new HttpException('Request not found', HttpStatus.NOT_FOUND);
    }

    const profile = request.businessProfile;
    const pendingData: UpdateBusinessProfileDto = request.snapshot;

    if (!pendingData) {
      throw new HttpException(
        'No pending changes to approve',
        HttpStatus.BAD_REQUEST,
      );
    }

    const company = profile.company;

    // Update Company
    if (company) {
      await this.companyRepository.save({
        ...company,
        name: pendingData.companyName || company.name,
        address: pendingData.companyAddress || company.address,
        postalCode: pendingData.companyPostalCode || company.postalCode,
        country: pendingData.companyCountry
          ? { id: pendingData.companyCountry }
          : company.country,
        city: pendingData.companyCity
          ? { id: pendingData.companyCity }
          : company.city,
        certificate: pendingData.certificateId
          ? { id: pendingData.certificateId }
          : company.certificate,
        certificateUrl: pendingData.certificateUrl || company.certificateUrl,
      });
    }

    // Update Profile
    const updatedProfile = await this.businessProfileRepository.save({
      ...profile,
      name: pendingData.name || profile.name,
      phone: pendingData.phone || profile.phone,
      jobTitle: pendingData.jobTitle || profile.jobTitle,
      status: ProfileStatusEnum.APPROVED,
      isApproved: true,
      approvedBy: { id: adminId },
      pendingData: null,
    });

    await this.changeRequestRepository.update(requestId, {
      status: ProfileStatusEnum.APPROVED,
    });

    return updatedProfile;
  }

  private async logFieldLevelChanges(
    request: ProfileChangeRequestEntity,
    currentProfile: BusinessProfileEntity,
    changes: any,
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

    const fieldRepo = manager
      ? manager.getRepository(ProfileChangeFieldEntity)
      : this.changeFieldRepository;

    const currentFlat = this.extractProfileSnapshot(currentProfile);

    for (const key of Object.keys(changes)) {
      const newValue = changes[key];
      const oldValue = currentFlat[key];

      if (oldValue !== newValue) {
        // For display purposes, we might want to get names instead of IDs for relations
        // but for now keeping it consistent with the existing logic
        let displayOldValue = oldValue;
        let displayNewValue = newValue;

        // Special handling for relation display names if available
        if (key === 'companyCountry' || key === 'companyCity') {
          const relationKey = key === 'companyCountry' ? 'country' : 'city';
          displayOldValue = currentProfile.company?.[relationKey]?.name || oldValue;
          // We don't easily have the new name here unless we fetch it, 
          // so we'll stick to the ID for newValue if it's a UUID.
        }

        const fieldRecord = fieldRepo.create({
          request,
          fieldName: fieldNameMap[key] || key,
          oldValue: displayOldValue,
          newValue: displayNewValue,
        });
        await fieldRepo.save(fieldRecord);
      }
    }
  }

  async rejectProfileRequest(
    requestId: string,
    reason: string | null,
    adminId?: string,
  ) {
    const request = await this.changeRequestRepository.findOne({
      where: { id: requestId },
      relations: { businessProfile: true },
    });

    if (!request) {
      throw new HttpException('request not found', HttpStatus.NOT_FOUND);
    }

    const determineStatus =
      request.businessProfile.status === ProfileStatusEnum.INIT_UPDATE
        ? ProfileStatusEnum.REJECTED
        : ProfileStatusEnum.APPROVED;

    await this.businessProfileRepository.update(request.businessProfile.id, {
      status: determineStatus,
    });

    return await this.changeRequestRepository.update(requestId, {
      status: ProfileStatusEnum.REJECTED,
      performingComment: reason ?? undefined,
      performedBy: { id: adminId },
    });
  }

  async getHistory(profileId: string) {
    return await this.changeRequestRepository.find({
      where: { businessProfile: { id: profileId } },
      relations: { performedBy: true, fields: true },
      order: { createdDate: 'DESC' },
    });
  }

  private async logHistory(
    profile: BusinessProfileEntity,
    status: ProfileStatusEnum,
    performedByUserId?: string,
    reason?: string | null,
    snapshot?: UpdateBusinessProfileDto,
    manager?: EntityManager,
    prevSnapShot?: UpdateBusinessProfileDto,
  ) {
    const requestRepo = manager
      ? manager.getRepository(ProfileChangeRequestEntity)
      : this.changeRequestRepository;

    let request = await requestRepo.findOne({
      where: {
        businessProfile: { id: profile.id },
        status: In([ProfileStatusEnum.INIT, ProfileStatusEnum.UPDATE]),
      },
      order: { createdDate: 'DESC' },
    });

    if (request) {
      request.status = status;
      if (performedByUserId) {
        request.performedBy = { id: performedByUserId } as any;
      }
      if (reason !== undefined) {
        request.reason = reason;
      }
      if (snapshot !== undefined) {
        request.snapshot = {
          ...(request.snapshot || {}),
          ...snapshot,
        } as UpdateBusinessProfileDto;
      }
      if (prevSnapShot && !request.prevSnapShot) {
        request.prevSnapShot = prevSnapShot;
      }
    } else {
      request = requestRepo.create({
        businessProfile: { id: profile.id },
        status,
        performedBy: performedByUserId ? { id: performedByUserId } : undefined,
        reason,
        snapshot,
        prevSnapShot,
      });
    }

    return await requestRepo.save(request);
  }

  private extractProfileSnapshot(
    profile: BusinessProfileEntity,
  ): UpdateBusinessProfileDto {
    return {
      name: profile.name,
      phone: profile.phone,
      jobTitle: profile.jobTitle,
      companyName: profile.company?.name,
      companyCountry: profile.company?.country?.id,
      companyCity: profile.company?.city?.id,
      companyPostalCode: profile.company?.postalCode,
      companyAddress: profile.company?.address,
      certificateId: profile.company?.certificate?.id,
      certificateUrl: profile.company?.certificateUrl,
    };
  }

  async getMyRequests(userId: string) {
    return await this.changeRequestRepository.find({
      where: { businessProfile: { user: { id: userId } } },
      order: { createdDate: 'DESC' },
    });
  }
}
