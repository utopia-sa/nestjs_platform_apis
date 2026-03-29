import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileEntity } from './entities/profile.entity';
import { BusinessProfileEntity } from './entities/business-profile.entity';
import { UploadAssetsModule } from '../upload-assets/upload-assets.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProfileEntity, BusinessProfileEntity]),
    UploadAssetsModule,
  ],
  controllers: [ProfileController],
  providers: [ProfileService],
  exports: [ProfileService],
})
export class ProfileModule {}
