import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

// Services
import { AuthService } from './auth.service';
import { OtpFlowService } from './services/otp-flow.service';
import { PasswordResetService } from './services/password-reset.service';
import { AdminInviteService } from './services/admin-invite.service';

// Controller
import { AuthController } from './auth.controller';

// Strategies
import { LocalStrategy } from './strategy/local.sterategy';
import { JwtStrategy } from './strategy/Jwt-strategy';
import { B2bRegistrationStrategy } from './strategies/registration/b2b-registration.strategy';
import { B2cRegistrationStrategy } from './strategies/registration/b2c-registration.strategy';

// Factories
import { RegistrationStrategyFactory } from './factories/registration-strategy.factory';

// Guards
import { PlatformsGuard } from './guards/platforms.guard';

// External modules
import { UserModule } from '../user/user.module';
import { ProfileModule } from '../profile/profile.module';
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';
import { OtpModule } from '../otp/otp.module';
import { MailModule } from '../mail/mail.module';
import { SmsModule } from '../sms/sms.module';

@Module({
  imports: [
    UserModule,
    ProfileModule,
    ConfigModule,
    OtpModule,
    MailModule,
    SmsModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.app.jwtSecret,
        signOptions: {
          expiresIn: parseInt(configService.app.jwtExpiration, 10),
        },
      }),
    }),
  ],
  providers: [
    AuthService,
    OtpFlowService,
    PasswordResetService,
    AdminInviteService,
    LocalStrategy,
    JwtStrategy,
    PlatformsGuard,
    RegistrationStrategyFactory,
    B2bRegistrationStrategy,
    B2cRegistrationStrategy,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
