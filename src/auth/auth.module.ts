import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from '../user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';
import { LocalStrategy } from './strategy/local.sterategy';
import { JwtStrategy } from './strategy/Jwt-strategy';
import { OtpModule } from 'src/otp/otp.module';
import { MailModule } from 'src/mail/mail.module';
import { ProfileModule } from 'src/profile/profile.module';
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
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
