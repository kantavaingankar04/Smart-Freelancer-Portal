import { PrismaService } from '../prisma.service';
import { Workspace, WorkspaceMember, Role } from '@prisma/client';
export declare class WorkspacesService {
    private prisma;
    constructor(prisma: PrismaService);
    createWorkspace(userId: string, name: string, slug: string): Promise<Workspace>;
    addMember(workspaceId: string, userId: string, role?: Role): Promise<WorkspaceMember>;
    findUserWorkspaces(userId: string): Promise<(Workspace & {
        members: WorkspaceMember[];
    })[]>;
}
