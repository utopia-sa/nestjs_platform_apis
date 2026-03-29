import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { B2CProfileEntity } from './entities/b2c-profile.entity';
import { B2CProfileController } from './b2c-profile.controller';
import { B2CProfileService } from './b2c-profile.service';
import { UploadAssetsModule } from '../../upload-assets/upload-assets.module';
import { UserModule } from '../../user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([B2CProfileEntity]),
    UploadAssetsModule,
    UserModule,
  ],
  controllers: [B2CProfileController],
  providers: [B2CProfileService],
  exports: [B2CProfileService],
})
export class B2CProfileModule {}
