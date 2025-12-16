import { Module } from '@nestjs/common';
import { InstituteBranchesController } from './institute-branch.controller';
import { InstituteBranchesService } from './institute-branch.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { LocationModule } from '../location/location.module';
import { InstituteEntity } from '../institute/institute.entity';
import { PackageEntity } from 'src/package/entities/package.entity';
import { PackageModule } from 'src/package/package.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([InstituteBranchesEntity, InstituteEntity]),
    LocationModule,
  ],
  controllers: [InstituteBranchesController],
  providers: [InstituteBranchesService],
  exports: [InstituteBranchesService],
})
export class InstituteBranchesModule { }
