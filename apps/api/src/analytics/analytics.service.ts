import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ProjectStatus } from '@prisma/client';

@Injectable()
export class AnalyticsService {
    constructor(private prisma: PrismaService) { }

    async getOverview(workspaceId: string) {
        const totalProjects = await this.prisma.project.count({
            where: { workspaceId },
        });

        const activeProjects = await this.prisma.project.count({
            where: { workspaceId, status: 'ACTIVE' },
        });

        // In a real app, filter tasks by workspace via project. 
        // For simplicity, we count tasks in projects belonging to the workspace.
        const completedTasks = await this.prisma.task.count({
            where: {
                project: { workspaceId },
                status: 'DONE',
            },
        });

        // Calculate revenue from PAID invoices
        const paidInvoices = await this.prisma.invoice.findMany({
            where: { workspaceId, status: 'PAID' },
            select: { amount: true },
        });

        const totalRevenue = paidInvoices.reduce((sum, inv) => sum + Number(inv.amount), 0);

        return {
            totalProjects,
            activeProjects,
            completedTasks,
            totalRevenue,
        };
    }

    async getProjectDistribution(workspaceId: string) {
        const distribution = await this.prisma.project.groupBy({
            by: ['status'],
            where: { workspaceId },
            _count: {
                status: true,
            },
        });

        return distribution.map((d) => ({
            name: d.status,
            value: d._count.status,
        }));
    }

    async getRevenueData(workspaceId: string) {
        // For MVP, we can mock this or try to aggregte. 
        // Aggregation by month in Prisma/SQL can be complex depending on DB.
        // Let's return mock data for the last 6 months for visualization demo.
        return [
            { name: 'Jan', total: 1200 },
            { name: 'Feb', total: 2100 },
            { name: 'Mar', total: 1800 },
            { name: 'Apr', total: 2400 },
            { name: 'May', total: 3200 },
            { name: 'Jun', total: 2800 },
        ];
    }
}
