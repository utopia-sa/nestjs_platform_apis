import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class CustomPackageInfoDto {
  @ApiProperty({ nullable: true })
  @IsUUID()
  packageId?: string;
}
