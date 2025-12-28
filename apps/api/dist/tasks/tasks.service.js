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
var TasksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const mail_service_1 = require("../mail/mail.service");
let TasksService = TasksService_1 = class TasksService {
    prisma;
    mailService;
    logger = new common_1.Logger(TasksService_1.name);
    constructor(prisma, mailService) {
        this.prisma = prisma;
        this.mailService = mailService;
    }
    async create(createTaskDto) {
        const task = await this.prisma.task.create({
            data: createTaskDto,
            include: { assignee: true, project: true },
        });
        if (task.assignee && task.assignee.email) {
            await this.mailService.sendTaskAssignmentEmail(task.assignee.email, task.title, task.project.title);
        }
        return task;
    }
    findAll(projectId) {
        return this.prisma.task.findMany({
            where: { projectId },
            include: { assignee: true, comments: true }
        });
    }
    findOne(id) {
        return this.prisma.task.findUnique({
            where: { id },
            include: { assignee: true, comments: true }
        });
    }
    async update(id, updateTaskDto) {
        const task = await this.prisma.task.update({
            where: { id },
            data: updateTaskDto,
            include: { assignee: true, project: true },
        });
        const dto = updateTaskDto;
        if (dto.assigneeId && task.assignee && task.assignee.email) {
            await this.mailService.sendTaskAssignmentEmail(task.assignee.email, task.title, task.project.title);
        }
        return task;
    }
    remove(id) {
        return this.prisma.task.delete({
            where: { id },
        });
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = TasksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        mail_service_1.MailService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map