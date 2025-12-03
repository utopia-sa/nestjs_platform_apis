import { Injectable } from '@nestjs/common';
import { PendingUserEntity } from 'src/user/pending-user.entity';
import { OtpEntity } from './otp.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from 'src/user/user.entity';
import { OtpPurposeEnum } from './otp-purpose.enum';
import { ConfigService } from '../config/config.service';

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(OtpEntity)
    private otpRepository: Repository<OtpEntity>,

    private configService: ConfigService,
  ) {}

  // expirationMins = 10;

  generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async createOtpRecordForPendingUsers(
    pendingUser: PendingUserEntity,
    otpCode: string,
    purpose: OtpPurposeEnum,
  ) {
    const expiresAt = new Date(
      Date.now() + this.configService.app.otpExpiration * 60 * 1000,
    );
    const otpEntity = this.otpRepository.create({
      pendingUser: pendingUser,
      otpCode: otpCode,
      expiresAt: expiresAt,
      purpose: purpose,
    });
    return await this.otpRepository.save(otpEntity);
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
    // const expirationMins = 10;
    const expiresAt = new Date(
      Date.now() + this.configService.app.otpExpiration * 60 * 1000,
    );
    const otpEntity = this.otpRepository.create({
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
}
