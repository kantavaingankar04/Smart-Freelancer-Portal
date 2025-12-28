import { ProjectStatus } from '@prisma/client';
export declare class CreateProjectDto {
    workspaceId: string;
    clientId?: string;
    title: string;
    description?: string;
    status?: ProjectStatus;
    startDate?: Date;
    deadline?: Date;
    budget?: number;
}
