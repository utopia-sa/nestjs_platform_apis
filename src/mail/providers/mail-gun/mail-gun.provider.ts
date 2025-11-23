import { MailProviderOptionDto } from '../mail-provider-option.dto';
import { MailProvider } from '../providers.interface';

export class MailgunProvider implements MailProvider {
  sendMail(options: MailProviderOptionDto) {
    // Use mailgun-js for actual implementation.
    // This is a stub.
    console.log('Sending via Mailgun:', options);
    return true;
  }
}
