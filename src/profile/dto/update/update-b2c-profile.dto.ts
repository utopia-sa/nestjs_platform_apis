import { PartialType } from '@nestjs/swagger';
import { CreateProfileDto } from '../create-b2c-profile.dto';

export class UpdateProfileDto extends PartialType(CreateProfileDto) {}
