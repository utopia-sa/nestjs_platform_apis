import { Module } from '@nestjs/common';
import { InstituteBranchesController } from './institute-branch.controller';
import { InstituteBranchesService } from './institute-branch.service';
import { InstituteBranchMediaService } from './institute-branch-media.service';
import { InstituteBranchSearchService } from './institute-branch-search.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { LocationModule } from '../location/location.module';
import { InstituteEntity } from '../institute/institute.entity';

import { InstituteBranchVideosEntity } from './sub-entities/institute-branch-video.entity';
// import { InstituteBranchImagesEntity } from './sub-entities/institute-branch-image.entity';
import { UploadAssetsModule } from 'src/upload-assets/upload-assets.module';
import { AssetEntity } from 'src/upload-assets/assets.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      InstituteBranchesEntity,
      InstituteEntity,
      InstituteBranchVideosEntity,
      AssetEntity,

      // InstituteBranchImagesEntity,
    ]),
    LocationModule,
    UploadAssetsModule,
  ],
  controllers: [InstituteBranchesController],
  providers: [
    InstituteBranchesService,
    InstituteBranchMediaService,
    InstituteBranchSearchService,
  ],
  exports: [
    InstituteBranchesService,
    InstituteBranchMediaService,
    InstituteBranchSearchService,
  ],
})
export class InstituteBranchesModule {}
