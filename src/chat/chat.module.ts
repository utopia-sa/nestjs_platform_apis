import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ConfigModule } from '../config/config.module';
import { LlmService } from './llm.service';
import { SchemaService } from './schema.service';
import { ChatGateway } from './chat.gateway';
import { SqlSanitizer } from './sql-sanitizer';

@Module({
  imports: [ConfigModule],
  providers: [
    ChatService,
    LlmService,
    SchemaService,
    ChatGateway,
    SqlSanitizer,
  ],
  controllers: [ChatController],
})
export class ChatModule {}
