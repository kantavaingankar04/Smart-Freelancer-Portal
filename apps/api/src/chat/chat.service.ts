import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ChatService {
    constructor(private prisma: PrismaService) { }

    async saveMessage(channelId: string, senderId: string, content: string) {
        return this.prisma.message.create({
            data: {
                channelId,
                senderId,
                content,
            },
            include: {
                sender: true,
            },
        });
    }

    async getMessages(channelId: string) {
        return this.prisma.message.findMany({
            where: { channelId },
            include: { sender: true },
            orderBy: { createdAt: 'asc' },
        });
    }

    async getUserChannels(userId: string) {
        return this.prisma.chatChannel.findMany({
            where: {
                participants: {
                    some: { id: userId },
                },
            },
            include: {
                messages: {
                    take: 1,
                    orderBy: { createdAt: 'desc' },
                },
                participants: true,
            },
        });
    }
}
