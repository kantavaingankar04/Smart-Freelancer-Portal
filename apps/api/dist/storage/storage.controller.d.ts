import { StorageService } from './storage.service';
export declare class StorageController {
    private readonly storageService;
    constructor(storageService: StorageService);
    getUploadUrl(body: {
        filename: string;
        contentType: string;
    }): Promise<{
        url: string;
        key: string;
    }>;
    getDownloadUrl(key: string): Promise<{
        url: string;
    }>;
}
