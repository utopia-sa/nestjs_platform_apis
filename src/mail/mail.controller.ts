import { Controller, Post } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailProviderTypeEnum } from './providers/mail-providors.enum';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}
  // @Post('gmail')
  // async gmail() {
  //   return this.mailService.sendOtpMail(
  //     'mstwalass@gmail.com',
  //     '0000',
  //     20,
  //     MailProviderTypeEnum.GMAIL,
  //   );
  // }
}
