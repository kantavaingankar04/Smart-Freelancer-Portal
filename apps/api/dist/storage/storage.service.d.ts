import { ConfigService } from '@nestjs/config';
export declare class StorageService {
    private configService;
    private s3Client;
    private bucketName;
    constructor(configService: ConfigService);
    getPresignedUploadUrl(filename: string, contentType: string): Promise<{
        url: string;
        key: string;
    }>;
    getPresignedDownloadUrl(fileKey: string): Promise<string>;
}
