import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ZohoModule } from '../zoho/zoho.module';
import { FormService } from './form.service';

import { FormEntity } from './form.entity';
import { ConfigModule } from '../config/config.module';
import { LocationModule } from '../location/location.module';
import { CategoryEntity } from '../category/category.entity';
import { FormController } from './form.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([FormEntity, CategoryEntity]),
    LocationModule,
    ZohoModule,
    ConfigModule,
  ],
  providers: [FormService],
  controllers: [FormController],
})
export class FormModule {}
