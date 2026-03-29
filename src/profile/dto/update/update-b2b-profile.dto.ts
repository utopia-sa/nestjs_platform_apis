import { PartialType } from '@nestjs/swagger';
import { CreateBusinessProfileDto } from '../create-b2b-profile.dto';

export class UpdateBusinessProfileDto extends PartialType(
  CreateBusinessProfileDto,
) {}
