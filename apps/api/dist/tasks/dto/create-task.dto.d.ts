import { TaskStatus, Priority } from '@prisma/client';
export declare class CreateTaskDto {
    projectId: string;
    assigneeId?: string;
    title: string;
    description?: string;
    status?: TaskStatus;
    priority?: Priority;
    dueDate?: Date;
}
