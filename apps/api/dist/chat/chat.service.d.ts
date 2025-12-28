import { PrismaService } from '../prisma.service';
export declare class ChatService {
    private prisma;
    constructor(prisma: PrismaService);
    saveMessage(channelId: string, senderId: string, content: string): Promise<{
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
    getMessages(channelId: string): Promise<({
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
    })[]>;
    getUserChannels(userId: string): Promise<({
        messages: {
            id: string;
            createdAt: Date;
            content: string;
            attachments: string | null;
            channelId: string;
            senderId: string;
        }[];
        participants: {
            id: string;
            email: string;
            firebaseUid: string;
            name: string | null;
            avatarUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string | null;
        type: string;
    })[]>;
}
