import { PartialType } from '@nestjs/swagger';
import { CreateB2CProfileDto } from './create-b2c-profile.dto';

export class UpdateB2CProfileDto extends PartialType(CreateB2CProfileDto) {}
