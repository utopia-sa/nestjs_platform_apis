// src/zoho/zoho.service.ts
import { Injectable, HttpException } from '@nestjs/common';
import axios from 'axios';
import { ZohoTokenService } from './zoho-token.service';
import { CreateZohoAccountDto } from './dto/create-zoho-account.dto';
import { ConfigService } from '../config/config.service';
import { CreateZohoContactDto } from './dto/create-zoho-contact.dto';

@Injectable()
export class ZohoService {
  private readonly baseUrl = 'https://www.zohoapis.com/crm/v2';

  constructor(
    private readonly tokenService: ZohoTokenService,
    private config: ConfigService,
  ) {}

  async createAccount(accountData: CreateZohoAccountDto) {
    const isZohoEnabled: boolean = this.config.zoho.enabled;
    if (!isZohoEnabled) {
      // console.log('Zoho integration is disabled.');
      return null;
    }
    const token = await this.tokenService.getAccessToken();
    // const token = '';
    try {
      //   // console.log(accountData);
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
      // console.log('Zoho integration is disabled.');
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
      // console.log(res.data);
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
