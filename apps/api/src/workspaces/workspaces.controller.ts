import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { WorkspacesService } from './workspaces.service';

@Controller('workspaces')
@UseGuards(AuthGuard('firebase-auth'))
export class WorkspacesController {
    constructor(private workspacesService: WorkspacesService) { }

    @Post()
    async create(@Request() req: any, @Body() body: { name: string; slug: string }) {
        return this.workspacesService.createWorkspace(req.user.id, body.name, body.slug);
    }

    @Get()
    async findAll(@Request() req: any) {
        return this.workspacesService.findUserWorkspaces(req.user.id);
    }
}
