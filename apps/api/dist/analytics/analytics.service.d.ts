import { PrismaService } from '../prisma.service';
export declare class AnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    getOverview(workspaceId: string): Promise<{
        totalProjects: number;
        activeProjects: number;
        completedTasks: number;
        totalRevenue: number;
    }>;
    getProjectDistribution(workspaceId: string): Promise<{
        name: import(".prisma/client").$Enums.ProjectStatus;
        value: number;
    }[]>;
    getRevenueData(workspaceId: string): Promise<{
        name: string;
        total: number;
    }[]>;
}
