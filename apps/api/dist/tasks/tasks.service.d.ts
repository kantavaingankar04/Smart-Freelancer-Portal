import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from '../prisma.service';
import { MailService } from '../mail/mail.service';
export declare class TasksService {
    private prisma;
    private mailService;
    private readonly logger;
    constructor(prisma: PrismaService, mailService: MailService);
    create(createTaskDto: CreateTaskDto): Promise<{
        project: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            workspaceId: string;
            title: string;
            description: string | null;
            status: import(".prisma/client").$Enums.ProjectStatus;
            startDate: Date | null;
            clientId: string | null;
            deadline: Date | null;
            budget: import("@prisma/client/runtime/library").Decimal | null;
        };
        assignee: {
            id: string;
            email: string;
            firebaseUid: string;
            name: string | null;
            avatarUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.TaskStatus;
        priority: import(".prisma/client").$Enums.Priority;
        startDate: Date | null;
        dueDate: Date | null;
        projectId: string;
        assigneeId: string | null;
    }>;
    findAll(projectId: string): import(".prisma/client").Prisma.PrismaPromise<({
        comments: {
            id: string;
            createdAt: Date;
            userId: string;
            content: string;
            taskId: string;
        }[];
        assignee: {
            id: string;
            email: string;
            firebaseUid: string;
            name: string | null;
            avatarUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.TaskStatus;
        priority: import(".prisma/client").$Enums.Priority;
        startDate: Date | null;
        dueDate: Date | null;
        projectId: string;
        assigneeId: string | null;
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__TaskClient<({
        comments: {
            id: string;
            createdAt: Date;
            userId: string;
            content: string;
            taskId: string;
        }[];
        assignee: {
            id: string;
            email: string;
            firebaseUid: string;
            name: string | null;
            avatarUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.TaskStatus;
        priority: import(".prisma/client").$Enums.Priority;
        startDate: Date | null;
        dueDate: Date | null;
        projectId: string;
        assigneeId: string | null;
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, updateTaskDto: UpdateTaskDto): Promise<{
        project: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            workspaceId: string;
            title: string;
            description: string | null;
            status: import(".prisma/client").$Enums.ProjectStatus;
            startDate: Date | null;
            clientId: string | null;
            deadline: Date | null;
            budget: import("@prisma/client/runtime/library").Decimal | null;
        };
        assignee: {
            id: string;
            email: string;
            firebaseUid: string;
            name: string | null;
            avatarUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.TaskStatus;
        priority: import(".prisma/client").$Enums.Priority;
        startDate: Date | null;
        dueDate: Date | null;
        projectId: string;
        assigneeId: string | null;
    }>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__TaskClient<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.TaskStatus;
        priority: import(".prisma/client").$Enums.Priority;
        startDate: Date | null;
        dueDate: Date | null;
        projectId: string;
        assigneeId: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
