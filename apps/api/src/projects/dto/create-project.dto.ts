import { ProjectStatus } from '@prisma/client';

export class CreateProjectDto {
    workspaceId: string;
    clientId?: string;
    title: string;
    description?: string;
    status?: ProjectStatus;
    startDate?: Date;
    deadline?: Date;
    budget?: number; // Check if Prisma expects Decimal
}
