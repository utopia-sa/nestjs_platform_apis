export class MailProviderOptionDto {
  to: string;
  subject: string;
  text?: string;
  html?: string;
  from?: string;
}
