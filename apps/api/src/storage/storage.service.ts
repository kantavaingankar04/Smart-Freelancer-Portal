import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class StorageService {
    private s3Client: S3Client;
    private bucketName: string;

    constructor(private configService: ConfigService) {
        this.bucketName = this.configService.get('AWS_S3_BUCKET_NAME') || 'local-bucket';
        this.s3Client = new S3Client({
            region: this.configService.get('AWS_REGION') || 'us-east-1',
            credentials: {
                accessKeyId: this.configService.get('AWS_ACCESS_KEY_ID') || 'minio',
                secretAccessKey: this.configService.get('AWS_SECRET_ACCESS_KEY') || 'minio123',
            },
            // Optional: endpoint for local S3 compatible storage (MinIO)
            endpoint: this.configService.get('AWS_S3_ENDPOINT'),
            forcePathStyle: true,
        });
    }

    async getPresignedUploadUrl(filename: string, contentType: string) {
        const fileKey = `uploads/${uuidv4()}-${filename}`;
        const command = new PutObjectCommand({
            Bucket: this.bucketName,
            Key: fileKey,
            ContentType: contentType,
        });

        const url = await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
        return { url, key: fileKey };
    }

    async getPresignedDownloadUrl(fileKey: string) {
        const command = new GetObjectCommand({
            Bucket: this.bucketName,
            Key: fileKey,
        });

        return await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
    }
}
