// src/zoho/zoho.controller.ts
import { Controller, Post, Get, Body } from '@nestjs/common';
import { ZohoService } from './zoho.service';
import { CreateZohoAccountDto } from './dto/create-zoho-account.dto';

@Controller('zoho')
export class ZohoController {
  constructor(private readonly zohoService: ZohoService) {}

  @Post('accounts')
  async createAccount(@Body() body: CreateZohoAccountDto) {
    return this.zohoService.createAccount(body);
  }

  @Get('accounts')
  async listAccounts() {
    return this.zohoService.listAccounts();
  }
}
