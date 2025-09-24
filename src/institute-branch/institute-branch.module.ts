import { Module } from '@nestjs/common';
import { InstituteBranchesController } from './institute-branch.controller';
import { InstituteBranchesService } from './institute-branch.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { LocationModule } from 'src/location/location.module';
import { InstituteEntity } from 'src/institute/institute.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([InstituteBranchesEntity, InstituteEntity]),
    LocationModule,
  ],
  controllers: [InstituteBranchesController],
  providers: [InstituteBranchesService],
  exports: [InstituteBranchesService],
})
export class InstituteBranchesModule {}
