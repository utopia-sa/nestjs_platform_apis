// chat/chat.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { ChatService } from './chat.service';
import { BasicMessageDto } from './dto/Basic-Message.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async chat(@Body() question: BasicMessageDto) {
    return this.chatService.basicChat(question);
  }
}
