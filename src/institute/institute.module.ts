import { Module } from '@nestjs/common';
import { InstituteController } from './institute.controller';
import { InstituteService } from './institute.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstituteEntity } from './institute.entity';
import { ZohoModule } from '../zoho/zoho.module';
import { InstituteBranchesModule } from '../institute-branch/institute-branch.module';
import { UploadAssetsModule } from '../upload-assets/upload-assets.module';
import { InstituteBranchesEntity } from '../institute-branch/institute-branch.entity';

import { InstituteBranchHandlerService } from './services/institute-branch-handler.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([InstituteEntity, InstituteBranchesEntity]),
    ZohoModule,
    InstituteBranchesModule,
    UploadAssetsModule,
  ],
  controllers: [InstituteController],
  providers: [InstituteService, InstituteBranchHandlerService],
})
export class InstituteModule {}
