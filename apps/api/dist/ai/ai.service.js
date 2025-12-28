"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const generative_ai_1 = require("@google/generative-ai");
let AiService = AiService_1 = class AiService {
    genAI;
    model;
    logger = new common_1.Logger(AiService_1.name);
    constructor() {
        const apiKey = process.env.GEMINI_API_KEY;
        if (apiKey) {
            this.genAI = new generative_ai_1.GoogleGenerativeAI(apiKey);
            this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        }
        else {
            this.logger.warn('GEMINI_API_KEY not found. AI features will use mock responses.');
        }
    }
    async prioritizeTasks(tasks) {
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
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
            return JSON.parse(cleanText);
        }
        catch (error) {
            this.logger.error('Failed to randomize tasks via AI', error);
            return this.mockPrioritizeTasks(tasks);
        }
    }
    mockPrioritizeTasks(tasks) {
        return tasks.map(t => ({
            id: t.id,
            priorityScore: Math.floor(Math.random() * 10) + 1,
            reasoning: 'Mock AI: Random priority assigned due to missing API configuration.'
        })).sort((a, b) => b.priorityScore - a.priorityScore);
    }
    async generateProposal(projectDetails) {
        if (!this.model) {
            return "Mock Proposal: Please configure GEMINI_API_KEY to generate real proposals.";
        }
        const prompt = `Generate a professional freelance proposal for the following project: ${JSON.stringify(projectDetails)}`;
        const result = await this.model.generateContent(prompt);
        return result.response.text();
    }
};
exports.AiService = AiService;
exports.AiService = AiService = AiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AiService);
//# sourceMappingURL=ai.service.js.map