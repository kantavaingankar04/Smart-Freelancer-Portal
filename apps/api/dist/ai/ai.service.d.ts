export declare class AiService {
    private genAI;
    private model;
    private readonly logger;
    constructor();
    prioritizeTasks(tasks: any[]): Promise<any>;
    private mockPrioritizeTasks;
    generateProposal(projectDetails: any): Promise<any>;
}
