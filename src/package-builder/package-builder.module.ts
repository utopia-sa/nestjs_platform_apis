import { Module } from '@nestjs/common';
import { PackageBuilderController } from './package-builder.controller';
import { PackageBuilderService } from './package-builder.service';

@Module({
  controllers: [PackageBuilderController],
  providers: [PackageBuilderService]
})
export class PackageBuilderModule {}
