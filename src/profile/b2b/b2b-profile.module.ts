import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BusinessProfileEntity } from './entities/b2b-profile.entity';
import { B2BProfileController } from './b2b-profile.controller';
import { B2BProfileService } from './b2b-profile.service';

@Module({
  imports: [TypeOrmModule.forFeature([BusinessProfileEntity])],
  controllers: [B2BProfileController],
  providers: [B2BProfileService],
  exports: [B2BProfileService],
})
export class B2BProfileModule {}
