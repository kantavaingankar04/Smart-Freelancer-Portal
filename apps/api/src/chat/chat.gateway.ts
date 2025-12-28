import {
    WebSocketGateway,
    SubscribeMessage,
    MessageBody,
    ConnectedSocket,
    WebSocketServer,
    OnGatewayConnection,
    OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({
    cors: {
        origin: '*', // Allow all for MVP
    },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    constructor(private readonly chatService: ChatService) { }

    handleConnection(client: Socket) {
        console.log(`Client connected: ${client.id}`);
        // Ideally verify token here: client.handshake.auth.token
    }

    handleDisconnect(client: Socket) {
        console.log(`Client disconnected: ${client.id}`);
    }

    @SubscribeMessage('joinRoom')
    handleJoinRoom(@MessageBody() channelId: string, @ConnectedSocket() client: Socket) {
        client.join(channelId);
        console.log(`Client ${client.id} joined room ${channelId}`);
        return { event: 'joined', room: channelId };
    }

    @SubscribeMessage('sendMessage')
    async handleMessage(
        @MessageBody() payload: { channelId: string; senderId: string; content: string },
        @ConnectedSocket() client: Socket,
    ) {
        const savedMessage = await this.chatService.saveMessage(
            payload.channelId,
            payload.senderId,
            payload.content,
        );
        this.server.to(payload.channelId).emit('message', savedMessage);
        return savedMessage;
    }
}
