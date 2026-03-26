import { Injectable, BadRequestException } from '@nestjs/common';
import { IRegistrationStrategy } from '../interfaces/registration-strategy.interface';
import { B2bRegistrationStrategy } from '../strategies/registration/b2b-registration.strategy';
import { B2cRegistrationStrategy } from '../strategies/registration/b2c-registration.strategy';
import { PlatformEnum } from '../platform.enum';

@Injectable()
export class RegistrationStrategyFactory {
  constructor(
    private readonly b2bStrategy: B2bRegistrationStrategy,
    private readonly b2cStrategy: B2cRegistrationStrategy,
  ) {}

  getStrategy(platform: PlatformEnum): IRegistrationStrategy {
    switch (platform) {
      case PlatformEnum.B2B:
        return this.b2bStrategy;
      case PlatformEnum.B2C:
        return this.b2cStrategy;
      default:
        throw new BadRequestException(`Unsupported platform: ${platform}`);
    }
  }
}
