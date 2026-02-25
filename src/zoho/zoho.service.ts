import { Injectable, Inject } from '@nestjs/common';
import { CreateZohoAccountDto } from './dto/create-zoho-account.dto';
import { CreateZohoContactDto } from './dto/create-zoho-contact.dto';
import type { ICrmProvider } from '../common/interfaces/crm-provider.interface';

export const CRM_PROVIDER = 'CRM_PROVIDER';

@Injectable()
export class ZohoService {
  constructor(
    @Inject(CRM_PROVIDER) private readonly crmProvider: ICrmProvider,
  ) {}

  async createAccount(accountData: CreateZohoAccountDto) {
    return this.crmProvider.createAccount(accountData);
  }

  async createContact(contactData: CreateZohoContactDto) {
    return this.crmProvider.createContact(contactData);
  }

  async listAccounts() {
    return this.crmProvider.listAccounts();
  }
}
