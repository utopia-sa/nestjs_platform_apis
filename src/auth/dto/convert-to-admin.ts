import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class ConvertToAdminDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  @ApiProperty({
    example: '',
    description: 'user Id of the user',
  })
  userId: string;
}
