import { Injectable } from '@nestjs/common';
import { PendingUserEntity } from 'src/user/pending-user.entity';
import { OtpEntity } from './otp.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(OtpEntity)
    private otpRepository: Repository<OtpEntity>,
  ) {}

  generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async createOtpRecordForPendingUsers(
    pendingUser: PendingUserEntity,
    otpCode: string,
  ) {
    const expirationMins = 10;
    const expiresAt = new Date(Date.now() + expirationMins * 60 * 1000);
    const otpEntity = this.otpRepository.create({
      pendingUser: pendingUser,
      otpCode: otpCode,
      expiresAt: expiresAt,
    });
    return await this.otpRepository.save(otpEntity);
  }

  async verifyOtpForPendingUser(
    pendingUser: PendingUserEntity,
    otpCode: string,
  ): Promise<boolean> {
    const otpRecord = await this.otpRepository.findOne({
      where: {
        pendingUser: { id: pendingUser.id },
        otpCode: otpCode,
        isUsed: false,
      },
      relations: { pendingUser: true },
    });

    if (!otpRecord || otpRecord.expiresAt < new Date()) return false;
    otpRecord.isUsed = true;
    await this.otpRepository.save(otpRecord);
    return true;
  }

  async verifyOtp(sentOtp: string, otpRecord: OtpEntity) {
    const isEqual = sentOtp === otpRecord.otpCode;
    if (isEqual === false) {
      return false;
    }

    if (!otpRecord || otpRecord.expiresAt < new Date()) return false;
    otpRecord.isUsed = true;
    await this.otpRepository.save(otpRecord);
    return true;
  }

  async getOtpWithPending(otpCode: string) {
    return await this.otpRepository.findOne({
      where: { otpCode: otpCode },
      relations: { pendingUser: true },
    });
  }
}
