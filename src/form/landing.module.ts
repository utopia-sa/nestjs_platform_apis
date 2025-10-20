import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ZohoModule } from '../zoho/zoho.module';
import { LandingService } from './landing.service';
import { LandingController } from './landing.controller';
import { FormEntity } from './form.entity';
import { ConfigModule } from '../config/config.module';
import { LocationModule } from 'src/location/location.module';
import { CategoryEntity } from 'src/category/category.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FormEntity, CategoryEntity]),
    LocationModule,
    ZohoModule,
    ConfigModule,
  ],
  providers: [LandingService],
  controllers: [LandingController],
})
export class LandingModule {}
