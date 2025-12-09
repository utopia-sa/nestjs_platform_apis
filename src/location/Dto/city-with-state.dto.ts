import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CityWithStateDto {
  @IsString()
  @IsNotEmpty()
  countryId: string;

  @IsString()
  @IsNotEmpty()
  cityName: string;

  @IsString()
  @IsNotEmpty()
  stateName: string;

  @IsString()
  @IsNotEmpty()
  stateCode: string;

  @IsBoolean()
  @IsNotEmpty()
  isEnabled: boolean;
}
