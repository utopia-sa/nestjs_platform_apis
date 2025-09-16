// src/zoho/zoho.service.ts
import { Injectable, HttpException } from '@nestjs/common';
import axios from 'axios';
import { ZohoTokenService } from './zoho-token.service';
import { CreateAccountDto } from './dto/create-account.dto';

@Injectable()
export class ZohoService {
  private readonly baseUrl = 'https://www.zohoapis.com/crm/v2';

  constructor(private readonly tokenService: ZohoTokenService) {}

  async createAccount(accountData: CreateAccountDto) {
    const token = await this.tokenService.getAccessToken();

    try {
      //   console.log(accountData);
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

  async listAccounts() {
    const token = await this.tokenService.getAccessToken();
    const res = await axios.get(`${this.baseUrl}/Accounts`, {
      headers: { Authorization: `Zoho-oauthtoken ${token}` },
    });
    return res.data;
  }
}
