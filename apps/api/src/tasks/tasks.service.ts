import { Injectable, Logger } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from '../prisma.service';

import { MailService } from '../mail/mail.service';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private prisma: PrismaService,
    private mailService: MailService,
  ) { }

  async create(createTaskDto: CreateTaskDto) {
    const task = await this.prisma.task.create({
      data: createTaskDto,
      include: { assignee: true, project: true },
    });

    if (task.assignee && task.assignee.email) {
      await this.mailService.sendTaskAssignmentEmail(
        task.assignee.email,
        task.title,
        task.project.title,
      );
    }

    return task;
  }

  findAll(projectId: string) {
    return this.prisma.task.findMany({
      where: { projectId },
      include: { assignee: true, comments: true }
    });
  }

  findOne(id: string) {
    return this.prisma.task.findUnique({
      where: { id },
      include: { assignee: true, comments: true }
    });
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) {
    const task = await this.prisma.task.update({
      where: { id },
      data: updateTaskDto,
      include: { assignee: true, project: true },
    });

    const dto = updateTaskDto as any; // Temporary cast to avoid mapped-types issue if assigneeId is missing
    if (dto.assigneeId && task.assignee && task.assignee.email) {
      await this.mailService.sendTaskAssignmentEmail(
        task.assignee.email,
        task.title,
        task.project.title,
      );
    }

    return task;
  }

  remove(id: string) {
    return this.prisma.task.delete({
      where: { id },
    });
  }
}
