import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { BasicMessageDto } from './dto/Basic-Message.dto';
import { UsePipes, ValidationPipe } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: [
      'https://utopia.sa',
      'https://dev.utopia.sa',
      'https://stg.utopia.sa',
    ],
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
      // Each client is already isolated by Socket.io.
      // We respond only to the client that sent the message.
      console.log(basicMessageDto);
      const response = await this.chatService.askAi(
        {
          user_query: basicMessageDto,
        },
        (status: string) => {
          client.emit('chatStatus', { status });
        },
      );

      // Emit the response back to the sender
      client.emit('chatResponse', response);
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
    console.log(`Client disconnected: ${client.id}`);
  }
}
