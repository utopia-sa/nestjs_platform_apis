import { Module } from '@nestjs/common';
import { SharedInstituteFeeService } from './shared-institute-fee.service';
import { SharedInstituteFeeController } from './shared-institute-fee.controller';

@Module({
  imports: [],

  providers: [SharedInstituteFeeService],

  controllers: [SharedInstituteFeeController],
})
export class SharedInstituteFeeModule {}
