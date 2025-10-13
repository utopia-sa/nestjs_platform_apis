import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ZohoModule } from '../zoho/zoho.module';
import { FormService } from './form.service';
import { FormController } from './form.controller';
import { FormEntity } from './form.entity';
import { ConfigModule } from '../config/config.module';
import { LocationModule } from 'src/location/location.module';
import { AdmissionTypeEntity } from './admission.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FormEntity, AdmissionTypeEntity]),
    LocationModule,
    ZohoModule,
    ConfigModule,
  ],
  providers: [FormService],
  controllers: [FormController],
})
export class FormModule {}
