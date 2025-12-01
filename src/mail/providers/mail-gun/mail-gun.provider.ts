import { MailProviderOptionDto } from '../mail-provider-option.dto';
import { IMailProvider } from '../mail-providers.interface';

export class MailgunProvider implements IMailProvider {
  sendMail(options: MailProviderOptionDto) {
    // Use mailgun-js for actual implementation.
    // This is a stub.
    // console.log('Sending via Mailgun:', options);
    return true;
  }
}
