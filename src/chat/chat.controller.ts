// chat/chat.controller.ts
import {
  Controller,
  Post,
  Body,
  Ip,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { BasicMessageDto } from './dto/Basic-Message.dto';
import { ApiBody } from '@nestjs/swagger';

// Simple in-memory rate limiter for REST endpoint
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 10; // max requests
const RATE_WINDOW_MS = 60 * 1000; // per minute

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiBody({
    type: BasicMessageDto,
  })
  async chat(@Body() question: BasicMessageDto, @Ip() ip: string) {
    // Rate limit check
    const now = Date.now();
    const entry = rateLimitMap.get(ip);

    if (!entry || now > entry.resetAt) {
      rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    } else {
      entry.count++;
      if (entry.count > RATE_LIMIT) {
        throw new HttpException(
          'Too many requests. Please wait a moment and try again.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
    }

    return this.chatService.askAi(question, ip);
  }
}
