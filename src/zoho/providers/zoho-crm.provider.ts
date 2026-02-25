import { Injectable, HttpException } from '@nestjs/common';
import axios from 'axios';
import { ZohoTokenService } from '../zoho-token.service';
import { ConfigService } from '../../config/config.service';
import { CreateZohoAccountDto } from '../dto/create-zoho-account.dto';
import { CreateZohoContactDto } from '../dto/create-zoho-contact.dto';
import { ICrmProvider } from '../../common/interfaces/crm-provider.interface';

@Injectable()
export class ZohoCrmProvider implements ICrmProvider {
  private readonly baseUrl = 'https://www.zohoapis.com/crm/v2';

  constructor(
    private readonly tokenService: ZohoTokenService,
    private config: ConfigService,
  ) {}

  async createAccount(accountData: CreateZohoAccountDto) {
    const isZohoEnabled: boolean = this.config.zoho.enabled;
    if (!isZohoEnabled) {
      return null;
    }
    const token = await this.tokenService.getAccessToken();
    try {
      const res = await axios.post(
        `${this.baseUrl}/Accounts`,
        { data: [accountData] },
        {
          headers: { Authorization: `Zoho-oauthtoken ${token}` },
        },
      );
      return res.data;
    } catch (err) {
      throw new HttpException(err.response?.data || 'Zoho error', 400);
    }
  }

  async createContact(contactData: CreateZohoContactDto) {
    const isZohoEnabled: boolean = this.config.zoho.enabled;
    if (!isZohoEnabled) {
      return;
    }
    const token = await this.tokenService.getAccessToken();
    try {
      const res = await axios.post(
        `${this.baseUrl}/Contacts`,
        { data: [contactData] },
        {
          headers: { Authorization: `Zoho-oauthtoken ${token}` },
        },
      );
      return res.data;
    } catch (err) {
      throw new HttpException(err.response?.data || 'Zoho error', 400);
    }
  }

  async listAccounts() {
    const token = await this.tokenService.getAccessToken();
    const res = await axios.get(`${this.baseUrl}/Accounts`, {
      headers: { Authorization: `Zoho-oauthtoken ${token}` },
    });
    return res.data;
  }
}
