import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CityWithStateDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  countryId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  cityName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  stateName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  stateCode: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  isEnabled: boolean;
}
