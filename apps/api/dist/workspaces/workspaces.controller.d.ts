import { WorkspacesService } from './workspaces.service';
export declare class WorkspacesController {
    private workspacesService;
    constructor(workspacesService: WorkspacesService);
    create(req: any, body: {
        name: string;
        slug: string;
    }): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        logoUrl: string | null;
        ownerId: string;
    }>;
    findAll(req: any): Promise<({
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        logoUrl: string | null;
        ownerId: string;
    } & {
        members: import(".prisma/client").WorkspaceMember[];
    })[]>;
}
