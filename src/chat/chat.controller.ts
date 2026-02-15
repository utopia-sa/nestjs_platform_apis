// chat/chat.controller.ts
import { Controller, Post, Body, Ip } from '@nestjs/common';
import { ChatService } from './chat.service';
import { BasicMessageDto } from './dto/Basic-Message.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiBody({
    type: BasicMessageDto,
  })
  async chat(@Body() question: BasicMessageDto, @Ip() ip: string) {
    return this.chatService.askAi(question, ip);
  }
}
