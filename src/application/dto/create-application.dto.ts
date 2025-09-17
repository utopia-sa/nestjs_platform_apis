import { ValidateNested } from 'class-validator';
import { PersonalInfoDto } from './personal.dto';
import { Type } from 'class-transformer';
import { AdditionalInfoDto } from './additional-info.dto';

export class CreateApplicationDto {
  @ValidateNested()
  @Type(() => PersonalInfoDto)
  personalInfo: PersonalInfoDto;

  @ValidateNested()
  @Type(() => AdditionalInfoDto)
  additionalInfo: AdditionalInfoDto;
}
