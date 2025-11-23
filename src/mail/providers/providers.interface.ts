import { MailProviderOptionDto } from './mail-provider-option.dto';

export interface MailProvider {
  sendMail(options: MailProviderOptionDto);
}
