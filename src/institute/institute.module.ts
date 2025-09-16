import { Module } from '@nestjs/common';
import { InstituteController } from './institute.controller';
import { InstituteService } from './institute.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstituteEntity } from './institute.entity';
import { ZohoModule } from 'src/zoho/zoho.module';

@Module({
  imports: [TypeOrmModule.forFeature([InstituteEntity]), ZohoModule],
  controllers: [InstituteController],
  providers: [InstituteService],
})
export class InstituteModule {}
