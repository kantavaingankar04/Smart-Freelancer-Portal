"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let AnalyticsService = class AnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getOverview(workspaceId) {
        const totalProjects = await this.prisma.project.count({
            where: { workspaceId },
        });
        const activeProjects = await this.prisma.project.count({
            where: { workspaceId, status: 'ACTIVE' },
        });
        const completedTasks = await this.prisma.task.count({
            where: {
                project: { workspaceId },
                status: 'DONE',
            },
        });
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
    async getProjectDistribution(workspaceId) {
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
    async getRevenueData(workspaceId) {
        return [
            { name: 'Jan', total: 1200 },
            { name: 'Feb', total: 2100 },
            { name: 'Mar', total: 1800 },
            { name: 'Apr', total: 2400 },
            { name: 'May', total: 3200 },
            { name: 'Jun', total: 2800 },
        ];
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map