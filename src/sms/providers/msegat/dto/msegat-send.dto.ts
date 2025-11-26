import { IsString, IsNotEmpty } from 'class-validator';

export class MsegatSendSmsDto {
  @IsString()
  @IsNotEmpty()
  userName: string;

  @IsString()
  @IsNotEmpty()
  apiKey: string;

  @IsString()
  @IsNotEmpty()
  numbers: string[];

  @IsString()
  @IsNotEmpty()
  userSender: string;

  @IsString()
  @IsNotEmpty()
  msg: string;

  @IsString()
  @IsNotEmpty()
  msgEncoding: string;
}
