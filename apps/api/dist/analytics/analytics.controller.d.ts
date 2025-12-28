import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getOverview(workspaceId: string): {};
    getProjectDistribution(workspaceId: string): never[] | Promise<{
        name: import(".prisma/client").$Enums.ProjectStatus;
        value: number;
    }[]>;
    getRevenueData(workspaceId: string): never[] | Promise<{
        name: string;
        total: number;
    }[]>;
}
