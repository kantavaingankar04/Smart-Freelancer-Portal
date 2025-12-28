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
exports.TimeTrackingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let TimeTrackingService = class TimeTrackingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async startTimer(userId, taskId, description) {
        const activeEntry = await this.prisma.timeEntry.findFirst({
            where: { userId, endTime: null },
        });
        if (activeEntry) {
            throw new common_1.BadRequestException('You already have a running timer.');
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
    async stopTimer(userId) {
        const activeEntry = await this.prisma.timeEntry.findFirst({
            where: { userId, endTime: null },
        });
        if (!activeEntry) {
            throw new common_1.BadRequestException('No active timer found.');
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
    async getEntries(userId) {
        return this.prisma.timeEntry.findMany({
            where: { userId },
            orderBy: { startTime: 'desc' },
            include: { task: true },
        });
    }
};
exports.TimeTrackingService = TimeTrackingService;
exports.TimeTrackingService = TimeTrackingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TimeTrackingService);
//# sourceMappingURL=time-tracking.service.js.map