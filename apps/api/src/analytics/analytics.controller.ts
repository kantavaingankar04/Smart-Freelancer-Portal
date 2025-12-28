import { Controller, Get, Query } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }

    @Get('overview')
    getOverview(@Query('workspaceId') workspaceId: string) {
        // Default to a mock ID if not provided, or handle error. 
        // ideally obtained from Request User context.
        // For now we trust the query param or assume 'default-workspace-id' for testing without auth context wrapper.
        if (!workspaceId) return {}; // Or throw error
        return this.analyticsService.getOverview(workspaceId);
    }

    @Get('projects')
    getProjectDistribution(@Query('workspaceId') workspaceId: string) {
        if (!workspaceId) return [];
        return this.analyticsService.getProjectDistribution(workspaceId);
    }

    @Get('revenue')
    getRevenueData(@Query('workspaceId') workspaceId: string) {
        if (!workspaceId) return [];
        return this.analyticsService.getRevenueData(workspaceId);
    }
}
