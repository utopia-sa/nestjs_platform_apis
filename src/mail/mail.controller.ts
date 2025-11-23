import { Controller, Post } from '@nestjs/common';
import { MailService } from './mail.service';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}
  @Post('gmail')
  async gmail() {
    return this.mailService.sendMail({
      to: 'mstwalass@gmail.com',
      subject: 'test gmail',
    });
  }
}
