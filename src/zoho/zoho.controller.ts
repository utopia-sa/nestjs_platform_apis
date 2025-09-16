// src/zoho/zoho.controller.ts
import { Controller, Post, Get, Body } from '@nestjs/common';
import { ZohoService } from './zoho.service';
import { CreateAccountDto } from './dto/create-account.dto';

@Controller('zoho')
export class ZohoController {
  constructor(private readonly zohoService: ZohoService) {}

  @Post('accounts')
  async createAccount(@Body() body: CreateAccountDto) {
    return this.zohoService.createAccount(body);
  }

  @Get('accounts')
  async listAccounts() {
    return this.zohoService.listAccounts();
  }
}
