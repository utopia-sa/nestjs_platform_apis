import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID } from 'class-validator';

export class AdditionalInfoDto {
  @IsString()
  @IsOptional()
  destinationCountry: string;

  @IsString()
  @IsOptional()
  destinationCity: string;

  @IsString()
  @IsOptional()
  courseDuration: string;

  @IsOptional()
  @IsUUID()
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    description: 'UUID of the service',
  })
  serviceId: string;
}
