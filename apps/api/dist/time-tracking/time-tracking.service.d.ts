import { PrismaService } from '../prisma.service';
export declare class TimeTrackingService {
    private prisma;
    constructor(prisma: PrismaService);
    startTimer(userId: string, taskId?: string, description?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        taskId: string | null;
        startTime: Date;
        endTime: Date | null;
        duration: number | null;
        isBillable: boolean;
    }>;
    stopTimer(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        taskId: string | null;
        startTime: Date;
        endTime: Date | null;
        duration: number | null;
        isBillable: boolean;
    }>;
    getEntries(userId: string): Promise<({
        task: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string | null;
            status: import(".prisma/client").$Enums.TaskStatus;
            priority: import(".prisma/client").$Enums.Priority;
            startDate: Date | null;
            dueDate: Date | null;
            projectId: string;
            assigneeId: string | null;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        taskId: string | null;
        startTime: Date;
        endTime: Date | null;
        duration: number | null;
        isBillable: boolean;
    })[]>;
}
