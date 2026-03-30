import { IsOptional, IsString } from 'class-validator';

export class AddCertificateDto {
  @IsString()
  @IsOptional()
  certificateUrl: string;
}
