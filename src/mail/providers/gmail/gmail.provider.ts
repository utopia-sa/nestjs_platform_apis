import { Injectable } from '@nestjs/common';

import { google } from 'googleapis';
import * as nodemailer from 'nodemailer';
import Mail from 'nodemailer/lib/mailer';
import { ConfigService } from '../../../config/config.service';
import { MailProviderOptionDto } from '../mail-provider-option.dto';

@Injectable()
export class GmailProvider {
  private oAuth2Client: any;
  private readonly gmailUser: string;
  private readonly clientId: string;
  private readonly clientSecret: string;
  private readonly redirectUri: string;
  private readonly refreshToken: string;

  constructor(private readonly configService: ConfigService) {
    this.gmailUser = this.configService.mail.gmailAppEmail;
    this.clientId = this.configService.mail.gmailClientId;
    this.clientSecret = this.configService.mail.gmailClientSecret;
    this.redirectUri = this.configService.mail.gmailAuthRedirectUrl;
    this.refreshToken = this.configService.mail.gmailRefreshToken;

    this.oAuth2Client = new google.auth.OAuth2(
      this.clientId,
      this.clientSecret,
      this.redirectUri,
    );
    this.oAuth2Client.setCredentials({ refresh_token: this.refreshToken });
  }

  //   async sendMail({
  //     to,
  //     subject,
  //     text,
  //     html,
  //     from,
  //   }: {
  //     to: string;
  //     subject: string;
  //     text?: string;
  //     html?: string;
  //     from?: string;
  //   }): Promise<boolean> {
  //     try {
  //       const accessTokenObj = await this.oAuth2Client.getAccessToken();
  //       const accessToken =
  //         typeof accessTokenObj === 'object' && accessTokenObj.token
  //           ? accessTokenObj.token
  //           : accessTokenObj;

  //       const transport = nodemailer.createTransport({
  //         service: 'gmail',
  //         auth: {
  //           type: 'OAuth2',
  //           user: this.gmailUser,
  //           clientId: this.clientId,
  //           clientSecret: this.clientSecret,
  //           refreshToken: this.refreshToken,
  //           accessToken,
  //         },
  //       });

  //       const mailOptions: Mail.Options = {
  //         from: from || `SENDER NAME <${this.gmailUser}>`,
  //         to,
  //         subject,
  //         text,
  //         html,
  //       };

  //       await transport.sendMail(mailOptions);
  //       return true;
  //     } catch (error) {
  //       console.error('Failed to send Gmail:', error);
  //       return false;
  //     }
  //   }

  async sendMail(options: MailProviderOptionDto): Promise<boolean> {
    const { to, subject, text, html, from } = options;
    try {
      const accessToken = await this.getAccessToken();
      const transport = this.createTransport(accessToken);
      const mailOptions = this.buildMailOptions({
        to,
        subject,
        text,
        html,
        from,
      });

      await transport.sendMail(mailOptions);
      return true;
    } catch (error) {
      console.error('Failed to send Gmail:', error);
      return false;
    }
  }

  private async getAccessToken(): Promise<string> {
    const accessTokenObj = await this.oAuth2Client.getAccessToken();
    return typeof accessTokenObj === 'object' && accessTokenObj.token
      ? accessTokenObj.token
      : accessTokenObj;
  }

  private createTransport(accessToken: string) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: this.gmailUser,
        clientId: this.clientId,
        clientSecret: this.clientSecret,
        refreshToken: this.refreshToken,
        accessToken,
      },
    });
  }

  private buildMailOptions({
    to,
    subject,
    text,
    html,
    from,
  }: {
    to: string;
    subject: string;
    text?: string;
    html?: string;
    from?: string;
  }): Mail.Options {
    return {
      from: from || `SENDER NAME <${this.gmailUser}>`,
      to,
      subject,
      text,
      html,
    };
  }
}
