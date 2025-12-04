import { IsNotEmpty, IsString } from 'class-validator';

export class CityWithStateDto {
  @IsString()
  @IsNotEmpty()
  countryId: string;

  @IsString()
  @IsNotEmpty()
  cityName: string; //Abbeville

  @IsString()
  @IsNotEmpty()
  stateName: string; //Alabama

  @IsString()
  @IsNotEmpty()
  stateCode: string; //AL
}
