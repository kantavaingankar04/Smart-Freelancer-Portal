import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly chatService;
    server: Server;
    constructor(chatService: ChatService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinRoom(channelId: string, client: Socket): {
        event: string;
        room: string;
    };
    handleMessage(payload: {
        channelId: string;
        senderId: string;
        content: string;
    }, client: Socket): Promise<{
        sender: {
            id: string;
            email: string;
            firebaseUid: string;
            name: string | null;
            avatarUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        content: string;
        attachments: string | null;
        channelId: string;
        senderId: string;
    }>;
}
