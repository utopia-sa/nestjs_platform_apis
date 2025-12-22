// fee-type.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeeTypeEntity } from './entities/fee-types.entity';
import { FeeNameEntity } from './entities/fee-name.entity';
import { FeeTypeService } from './institute-branch-fee.service';
import { FeeTypeController } from './institute-branch-fee.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FeeTypeEntity, FeeNameEntity])],
  providers: [FeeTypeService],
  controllers: [FeeTypeController],
  exports: [TypeOrmModule],
})
export class FeeTypeModule { }