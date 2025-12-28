import { AiService } from './ai.service';
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    prioritizeTasks(tasks: any[]): Promise<any>;
    generateProposal(project: any): Promise<any>;
}
