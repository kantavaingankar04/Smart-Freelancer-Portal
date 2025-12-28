import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma, Workspace, WorkspaceMember, Role } from '@prisma/client';

@Injectable()
export class WorkspacesService {
    constructor(private prisma: PrismaService) { }

    async createWorkspace(userId: string, name: string, slug: string): Promise<Workspace> {
        // Check if slug exists
        const existing = await this.prisma.workspace.findUnique({ where: { slug } });
        if (existing) {
            throw new ConflictException('Workspace with this slug already exists');
        }

        // Transaction to create workspace and add owner as member
        return this.prisma.$transaction(async (tx) => {
            const workspace = await tx.workspace.create({
                data: {
                    name,
                    slug,
                    ownerId: userId,
                },
            });

            await tx.workspaceMember.create({
                data: {
                    userId,
                    workspaceId: workspace.id,
                    role: Role.OWNER,
                },
            });

            return workspace;
        });
    }

    async addMember(workspaceId: string, userId: string, role: Role = Role.MEMBER): Promise<WorkspaceMember> {
        return this.prisma.workspaceMember.create({
            data: {
                workspaceId,
                userId,
                role,
            },
        });
    }

    async findUserWorkspaces(userId: string): Promise<(Workspace & { members: WorkspaceMember[] })[]> {
        return this.prisma.workspace.findMany({
            where: {
                members: {
                    some: {
                        userId,
                    },
                },
            },
            include: {
                members: true,
            }
        });
    }
}
