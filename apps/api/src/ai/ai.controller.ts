import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
// import { AuthGuard } from '@nestjs/passport'; // Uncomment when ready to protect

@Controller('ai')
export class AiController {
    constructor(private readonly aiService: AiService) { }

    // @UseGuards(AuthGuard('firebase-auth'))
    @Post('prioritize')
    async prioritizeTasks(@Body('tasks') tasks: any[]) {
        return this.aiService.prioritizeTasks(tasks);
    }

    // @UseGuards(AuthGuard('firebase-auth'))
    @Post('proposal')
    async generateProposal(@Body('project') project: any) {
        return this.aiService.generateProposal(project);
    }
}
