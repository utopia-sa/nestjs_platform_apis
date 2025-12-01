// src/zoho/zoho-token.service.ts
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '../config/config.service';

@Injectable()
export class ZohoTokenService {
  private readonly clientId: string;
  private readonly clientSecret: string;
  private readonly redirectUri: string;
  private readonly refreshToken: string;

  constructor(private configService: ConfigService) {
    this.clientId = this.configService.zoho.clientId;
    this.clientSecret = this.configService.zoho.clientSecret;
    this.redirectUri =
      this.configService.app.appUrl + this.configService.zoho.redirectRoute;
    this.refreshToken = this.configService.zoho.refreshToken;
  }
  private accessToken: string | null = null;
  private tokenExpiry: number | null = null;

  /**
   * Get valid access token, refresh if expired
   */
  async getAccessToken(): Promise<string> {
    const now = Date.now();
    // // console.log(this.clientId);

    // Use cached token if still valid
    if (this.accessToken && this.tokenExpiry && now < this.tokenExpiry) {
      return this.accessToken;
    }

    // Refresh access token
    try {
      const res = await axios.post(
        'https://accounts.zoho.com/oauth/v2/token',
        null,
        {
          params: {
            refresh_token: this.refreshToken,
            client_id: this.clientId,
            client_secret: this.clientSecret,
            grant_type: 'refresh_token',
            redirect_uri: this.redirectUri,
          },
        },
      );

      this.accessToken = res.data.access_token;
      this.tokenExpiry = now + res.data.expires_in * 1000; // 1h default
      // console.log(res.data);
      if (!this.accessToken) {
        // console.log(res.data);
        throw new Error('No access token in response');
      }
      return this.accessToken;
    } catch (err) {
      // console.log(err);
      throw new HttpException(
        err.response?.data || 'Failed to refresh token',
        HttpStatus.UNAUTHORIZED,
      );
    }
  }
}
