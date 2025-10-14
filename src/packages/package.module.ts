import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { packageEntity } from './package.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { ServiceEntity } from 'src/service/service.entity';
import { PackageService } from './package.service';
import { packageController } from './package.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      packageEntity,
      InstituteBranchesEntity,
      ServiceEntity,
    ]),
  ],
  providers: [PackageService],
  controllers: [packageController],
})
export class PackageModule {}
