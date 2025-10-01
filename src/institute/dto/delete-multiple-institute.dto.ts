import { IsArray, ArrayNotEmpty, IsString, IsNotEmpty } from 'class-validator';

export class DeleteInstitutesDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  ids: string[];
}
