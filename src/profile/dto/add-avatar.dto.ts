import { IsOptional, IsString } from 'class-validator';

export class AddAvatarDto {
  @IsString()
  @IsOptional()
  avatarUrl: string;
}
