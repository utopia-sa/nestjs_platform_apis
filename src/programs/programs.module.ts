import { Module } from '@nestjs/common';
import { ProgramsService } from './programs.service';
import { ProgramsController } from './programs.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgramEntity } from './program.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { ServiceEntity } from 'src/service/service.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProgramEntity,
      InstituteBranchesEntity,
      ServiceEntity,
    ]),
  ],
  providers: [ProgramsService],
  controllers: [ProgramsController],
})
export class ProgramsModule {}
