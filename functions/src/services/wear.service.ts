// Wear Service - Business logic for wardrobe operations
import { v4 as uuidv4 } from 'uuid';
import { WearItem, WearUploadRequest, WearUploadResponse, WardrobeResponse, WearDeleteResponse } from '../types';
import { IWearDao } from '../dao';

export class WearService {
    constructor(private wearDao: IWearDao) { }

    async uploadWear(request: WearUploadRequest): Promise<WearUploadResponse> {
        const wearId = uuidv4();
        const now = new Date().toISOString();

        const wearItem: WearItem = {
            wearId,
            userId: request.userId,
            metadata: request.metadata,
            contentType: request.contentType,
            uploadedAt: now,
            // In real implementation, would save to Firebase Storage and store path
            imagePath: `wardrobe/${request.userId}/${wearId}`,
        };

        await this.wearDao.create(wearItem);

        return {
            wearId,
            metadata: request.metadata,
            uploadedAt: now,
        };
    }

    async listWardrobe(userId: string): Promise<WardrobeResponse> {
        const items = await this.wearDao.findByUserId(userId);

        return {
            items: items.map((item) => ({
                wearId: item.wearId,
                metadata: item.metadata,
                uploadedAt: item.uploadedAt,
            })),
        };
    }

    async deleteWear(wearId: string, userId: string): Promise<WearDeleteResponse> {
        // Verify ownership before delete
        const wearItem = await this.wearDao.findById(wearId);

        if (!wearItem) {
            throw new Error('Wear item not found');
        }

        if (wearItem.userId !== userId) {
            throw new Error('Unauthorized: Wear item does not belong to user');
        }

        const success = await this.wearDao.delete(wearId);
        return { success };
    }

    async getWear(wearId: string): Promise<WearItem | null> {
        return this.wearDao.findById(wearId);
    }

    async getWearItems(wearIds: string[]): Promise<WearItem[]> {
        const items: WearItem[] = [];
        for (const id of wearIds) {
            const item = await this.wearDao.findById(id);
            if (item) {
                items.push(item);
            }
        }
        return items;
    }
}
