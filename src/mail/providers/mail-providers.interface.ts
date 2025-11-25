import { MailProviderOptionDto } from './mail-provider-option.dto';

export interface IMailProvider {
  sendMail(options: MailProviderOptionDto);
}
