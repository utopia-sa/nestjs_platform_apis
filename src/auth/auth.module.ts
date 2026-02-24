import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

// Services
import { AuthService } from './services/auth.service';
import { OtpFlowService } from './services/otp-flow.service';
import { PasswordResetService } from './services/password-reset.service';
import { AdminInviteService } from './services/admin-invite.service';

// Controller
import { AuthController } from './auth.controller';

// Strategies
import { LocalStrategy } from './strategy/local.sterategy';
import { JwtStrategy } from './strategy/Jwt-strategy';

// External modules
import { UserModule } from '../user/user.module';
import { ProfileModule } from 'src/profile/profile.module';
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';
import { OtpModule } from 'src/otp/otp.module';
import { MailModule } from 'src/mail/mail.module';
import { SmsModule } from 'src/sms/sms.module';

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
  ],
  controllers: [AuthController],
})
export class AuthModule {}
