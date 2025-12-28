import { Injectable, Logger } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
    private genAI: GoogleGenerativeAI;
    private model: any;
    private readonly logger = new Logger(AiService.name);

    constructor() {
        const apiKey = process.env.GEMINI_API_KEY;
        if (apiKey) {
            this.genAI = new GoogleGenerativeAI(apiKey);
            this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        } else {
            this.logger.warn('GEMINI_API_KEY not found. AI features will use mock responses.');
        }
    }

    async prioritizeTasks(tasks: any[]) {
        if (!this.model) {
            return this.mockPrioritizeTasks(tasks);
        }

        try {
            const prompt = `
        You are a project manager AI. Analyze the following tasks and assign a priority score (1-10) and a brief reasoning for each.
        Return the result as a valid JSON array of objects with keys: "id", "priorityScore", "reasoning".
        Do not include markdown formatting like \`\`\`json. Just the raw JSON string.

        Tasks:
        ${JSON.stringify(tasks.map(t => ({ id: t.id, title: t.title, description: t.description, status: t.status, deadline: t.deadline })))}
      `;

            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            // Clean up markdown if present
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

            return JSON.parse(cleanText);
        } catch (error) {
            this.logger.error('Failed to randomize tasks via AI', error);
            return this.mockPrioritizeTasks(tasks);
        }
    }

    private mockPrioritizeTasks(tasks: any[]) {
        return tasks.map(t => ({
            id: t.id,
            priorityScore: Math.floor(Math.random() * 10) + 1,
            reasoning: 'Mock AI: Random priority assigned due to missing API configuration.'
        })).sort((a, b) => b.priorityScore - a.priorityScore);
    }

    async generateProposal(projectDetails: any) {
        if (!this.model) {
            return "Mock Proposal: Please configure GEMINI_API_KEY to generate real proposals.";
        }
        const prompt = `Generate a professional freelance proposal for the following project: ${JSON.stringify(projectDetails)}`;
        const result = await this.model.generateContent(prompt);
        return result.response.text();
    }
}
