import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class RegisterByInviteDto {
  @ApiProperty({ description: 'Invite token received via email' })
  @IsString()
  @IsNotEmpty()
  token: string;

  @ApiProperty({
    example: 'strongPassword123',
    description: 'Password (6-20 characters)',
  })
  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  password: string;
}
