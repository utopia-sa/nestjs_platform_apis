import { CreateZohoAccountDto } from '../../zoho/dto/create-zoho-account.dto';
import { CreateZohoContactDto } from '../../zoho/dto/create-zoho-contact.dto';

export interface ICrmProvider {
  createAccount(accountData: CreateZohoAccountDto): Promise<unknown>;
  createContact(contactData: CreateZohoContactDto): Promise<unknown>;
  listAccounts(): Promise<unknown>;
}
