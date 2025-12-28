import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { TimeTrackingService } from './time-tracking.service';
// import { AuthGuard } from '@nestjs/passport';

@Controller('time-tracking')
export class TimeTrackingController {
    constructor(private readonly timeTrackingService: TimeTrackingService) { }

    // @UseGuards(AuthGuard('firebase-auth'))
    @Post('start')
    async startTimer(@Body() body: { userId: string; taskId?: string; description?: string }) {
        return this.timeTrackingService.startTimer(body.userId, body.taskId, body.description);
    }

    @Post('stop')
    async stopTimer(@Body() body: { userId: string }) {
        return this.timeTrackingService.stopTimer(body.userId);
    }

    @Get('entries')
    async getEntries(@Request() req: any) {
        // Ideally get userId from req.user
        const userId = req.query.userId || 'test-user-id';
        return this.timeTrackingService.getEntries(userId);
    }
}
