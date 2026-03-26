import { Injectable } from '@nestjs/common';
import { OtpEntity } from './otp.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { OtpPurposeEnum } from './otp-purpose.enum';
import { ConfigService } from '../config/config.service';
import { PlatformEnum } from '../auth/platform.enum';

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(OtpEntity)
    private otpRepository: Repository<OtpEntity>,

    private configService: ConfigService,
  ) {}

  generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async createRegistrationOtp(
    identifier: string,
    platform: PlatformEnum,
    otpCode: string,
    purpose: OtpPurposeEnum,
  ) {
    const expiresAt = new Date(
      Date.now() + this.configService.app.otpExpiration * 60 * 1000,
    );
    const otpEntity = this.otpRepository.create({
      identifier,
      platform,
      otpCode,
      expiresAt,
      purpose,
    });
    return await this.otpRepository.save(otpEntity);
  }

  async findLatestOtp(identifier: string, purpose: OtpPurposeEnum) {
    return await this.otpRepository.findOne({
      where: {
        identifier,
        purpose,
        isVerified: false,
      },
      order: { createdDate: 'DESC' },
    });
  }

  async findVerifiedRegistrationOtp(
    identifier: string,
    platform: PlatformEnum,
  ) {
    return await this.otpRepository.findOne({
      where: {
        identifier,
        platform,
        purpose: OtpPurposeEnum.ACCOUNT_REGISTRATION,
        isVerified: true,
      },
      order: { createdDate: 'DESC' },
    });
  }

  async verifyOtp(sentOtp: string, otpRecord: OtpEntity) {
    const isEqual = sentOtp === otpRecord.otpCode;
    if (isEqual === false) {
      return false;
    }

    if (!otpRecord || otpRecord.expiresAt < new Date()) return false;
    otpRecord.isVerified = true;
    await this.otpRepository.save(otpRecord);
    return true;
  }

  async createOtpRecordForUser(
    user: UserEntity,
    otpCode: string,
    purpose: OtpPurposeEnum,
  ) {
    const expiresAt = new Date(
      Date.now() + this.configService.app.otpExpiration * 60 * 1000,
    );
    const otpEntity = this.otpRepository.create({
      identifier: user.identifier,
      user,
      otpCode,
      expiresAt,
      purpose: purpose,
    });
    return await this.otpRepository.save(otpEntity);
  }

  async makeOtpVerified(otp: OtpEntity) {
    await this.otpRepository.update({ id: otp.id }, { isVerified: true });
  }

  async deleteOtp(id: string, manager?: EntityManager) {
    const otpRepo = manager
      ? manager.getRepository(OtpEntity)
      : this.otpRepository;
    await otpRepo.delete({ id });
  }

  async softDeleteOtp(id: string, manager?: EntityManager) {
    const otpRepo = manager
      ? manager.getRepository(OtpEntity)
      : this.otpRepository;
    await otpRepo.softDelete({ id });
  }
}
