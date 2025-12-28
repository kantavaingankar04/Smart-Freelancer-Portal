import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TimeTrackingService {
    constructor(private prisma: PrismaService) { }

    async startTimer(userId: string, taskId?: string, description?: string) {
        // Check if user has a running timer
        const activeEntry = await this.prisma.timeEntry.findFirst({
            where: { userId, endTime: null },
        });

        if (activeEntry) {
            throw new BadRequestException('You already have a running timer.');
        }

        return this.prisma.timeEntry.create({
            data: {
                userId,
                taskId,
                startTime: new Date(),
                description,
            },
        });
    }

    async stopTimer(userId: string) {
        const activeEntry = await this.prisma.timeEntry.findFirst({
            where: { userId, endTime: null },
        });

        if (!activeEntry) {
            throw new BadRequestException('No active timer found.');
        }

        const endTime = new Date();
        const duration = Math.floor((endTime.getTime() - activeEntry.startTime.getTime()) / 1000);

        return this.prisma.timeEntry.update({
            where: { id: activeEntry.id },
            data: {
                endTime,
                duration,
            },
        });
    }

    async getEntries(userId: string) {
        return this.prisma.timeEntry.findMany({
            where: { userId },
            orderBy: { startTime: 'desc' },
            include: { task: true },
        });
    }
}
