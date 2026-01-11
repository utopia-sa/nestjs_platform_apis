import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID, IsNumber } from 'class-validator';

export class DurationInfoDto {
  @ApiProperty({ nullable: false })
  @IsUUID()
  @IsNotEmpty()
  durationId: string;

  @ApiProperty({ nullable: false })
  @IsNumber()
  @IsNotEmpty()
  durationNumberOfWeeks: number;
}
