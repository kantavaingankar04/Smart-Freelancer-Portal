import { Controller, Post, Body, UseGuards, Get, Query } from '@nestjs/common';
import { StorageService } from './storage.service';
// Assuming AuthGuard is available
// import { AuthGuard } from '@nestjs/passport';

@Controller('storage')
export class StorageController {
    constructor(private readonly storageService: StorageService) { }

    @Post('upload-url')
    // @UseGuards(AuthGuard('firebase-auth'))
    async getUploadUrl(@Body() body: { filename: string; contentType: string }) {
        return this.storageService.getPresignedUploadUrl(body.filename, body.contentType);
    }

    @Get('download-url')
    async getDownloadUrl(@Query('key') key: string) {
        return { url: await this.storageService.getPresignedDownloadUrl(key) };
    }
}
