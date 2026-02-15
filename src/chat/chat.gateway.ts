import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { UsePipes, ValidationPipe } from '@nestjs/common';

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5; // max requests
const RATE_WINDOW_MS = 60 * 1000; // per minute

function isRateLimited(clientId: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(clientId);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(clientId, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  entry.count++;
  if (entry.count > RATE_LIMIT) {
    return true;
  }
  return false;
}

@WebSocketGateway({
  cors: {
    origin: ['*'],
    credentials: true,
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {}

  @UsePipes(new ValidationPipe())
  @SubscribeMessage('chat')
  async handleChat(
    @MessageBody() basicMessageDto: string,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      // Rate limit check
      if (isRateLimited(client.id)) {
        client.emit('chatError', {
          message:
            'You are sending too many messages. Please wait a moment and try again.',
        });
        return;
      }

      // Signal the start of a streaming response
      client.emit('chatStreamStart', {});

      // Stream token-by-token to the client
      for await (const chunk of this.chatService.askAiStream(
        { user_query: basicMessageDto },
        client.id,
        (status: string) => {
          client.emit('chatStatus', { status });
        },
      )) {
        console.log('streaming started');
        client.emit('chatResponse', { chunk });
        // client.emit('chatStreamChunk', { chunk });
      }

      // Signal the end of the streaming response
      client.emit('chatStreamEnd', {});
    } catch (error) {
      client.emit('chatError', {
        message: 'I encountered an issue while processing your request.',
        details: error.message || 'An unexpected error occurred.',
      });
    }
  }

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    // Clean up rate limit entry on disconnect
    rateLimitMap.delete(client.id);
    console.log(`Client disconnected: ${client.id}`);
  }
}
