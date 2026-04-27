import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadAssetsModule } from '../upload-assets/upload-assets.module';
import { ProfileService } from './profile.service';
import { B2CProfileStrategy } from './b2c/b2c-profile.strategy';
import { B2BProfileStrategy } from './b2b/b2b-profile.strategy';
import { B2CProfileEntity } from './b2c/entities/b2c-profile.entity';
import { BusinessProfileEntity } from './b2b/entities/b2b-profile.entity';
import { ProfileChangeRequestEntity } from './b2b/entities/profile-change-request.entity';
import { ProfileChangeFieldEntity } from './b2b/entities/profile-change-field.entity';
import { CompanyEntity } from './b2b/entities/company.entity';
import { ProfileController } from './profile.controller';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      B2CProfileEntity,
      BusinessProfileEntity,
      ProfileChangeRequestEntity,
      ProfileChangeFieldEntity,
      CompanyEntity,
    ]),
    UploadAssetsModule,
    UserModule,
  ],
  controllers: [ProfileController],
  providers: [ProfileService, B2CProfileStrategy, B2BProfileStrategy],
  exports: [ProfileService],
})
export class ProfileModule {}
