import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';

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

// Guards
import { PlatformsGuard } from './guards/platforms.guard';

// Entities
import { InviteTokenEntity } from '../user/entities/invite-tokens.entity';

// External modules
import { UserModule } from '../user/user.module';
import { B2CProfileModule } from '../profile/b2c/b2c-profile.module';
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';
import { OtpModule } from '../otp/otp.module';
import { MailModule } from '../mail/mail.module';
import { SmsModule } from '../sms/sms.module';
import { B2BProfileModule } from 'src/profile/b2b/b2b-profile.module';

@Module({
  imports: [
    UserModule,
    B2CProfileModule,
    B2BProfileModule,
    ConfigModule,
    OtpModule,
    MailModule,
    SmsModule,
    TypeOrmModule.forFeature([InviteTokenEntity]),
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
  ],
  controllers: [AuthController],
})
export class AuthModule {}
