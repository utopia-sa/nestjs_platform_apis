import { Module } from '@nestjs/common';
import { InstituteController } from './institute.controller';
import { InstituteService } from './institute.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstituteEntity } from './institute.entity';
import { ZohoModule } from '../zoho/zoho.module';
import { InstituteBranchesModule } from '../institute-branch/institute-branch.module';
import { UploadAssetsModule } from 'src/upload-assets/upload-assets.module';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';

// import { LocationModule } from '../location/location.module';

import { InstituteBranchHandlerService } from './services/institute-branch-handler.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([InstituteEntity, InstituteBranchesEntity]),
    ZohoModule,
    InstituteBranchesModule,
    UploadAssetsModule,
    // LocationModule,
  ],
  controllers: [InstituteController],
  providers: [InstituteService, InstituteBranchHandlerService],
})
export class InstituteModule {}
