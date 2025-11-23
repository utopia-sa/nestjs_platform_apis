import { Controller, Post } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailProviderTypeEnum } from './providors.enum';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}
  @Post('gmail')
  async gmail() {
    return this.mailService.sendMail(
      {
        to: 'mstwalass@gmail.com',
        subject: 'test gmail',
      },
      MailProviderTypeEnum.GMAIL,
    );
  }
}
