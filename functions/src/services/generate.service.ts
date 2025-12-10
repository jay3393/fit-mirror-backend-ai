// Generate Service - Business logic for outfit generation
import { v4 as uuidv4 } from 'uuid';
import { Generation, GenerateRequest, GenerateResponse } from '../types';
import { IGenerationDao } from '../dao';
import { IAIService } from './ai.service.interface';
import { AvatarService } from './avatar.service';
import { WearService } from './wear.service';

export class GenerateService {
    constructor(
        private generationDao: IGenerationDao,
        private aiService: IAIService,
        private avatarService: AvatarService,
        private wearService: WearService
    ) { }

    async generateOutfit(request: GenerateRequest): Promise<GenerateResponse> {
        // Validate avatar exists
        const avatar = await this.avatarService.getAvatar(request.avatarId);
        if (!avatar) {
            throw new Error('Avatar not found');
        }

        if (avatar.userId !== request.userId) {
            throw new Error('Unauthorized: Avatar does not belong to user');
        }

        // Validate all wear items exist
        const wearItems = await this.wearService.getWearItems(request.wearIds);
        const foundIds = wearItems.map((item) => item.wearId);
        const missingIds = request.wearIds.filter((id) => !foundIds.includes(id));

        if (missingIds.length > 0) {
            throw new Error(`Wear items not found: ${missingIds.join(', ')}`);
        }

        // Check ownership of wear items
        const unauthorizedItems = wearItems.filter((item) => item.userId !== request.userId);
        if (unauthorizedItems.length > 0) {
            throw new Error('Unauthorized: Some wear items do not belong to user');
        }

        // Call AI service to generate outfit image
        const avatarPath = avatar.imagePath || '';
        const wearPaths = wearItems.map((item) => item.imagePath || '');
        const imageUrl = await this.aiService.generateOutfitImage(
            avatarPath,
            wearPaths,
            request.prompt
        );

        const generationId = uuidv4();
        const now = new Date().toISOString();

        // Store generation record
        const generation: Generation = {
            generationId,
            userId: request.userId,
            avatarId: request.avatarId,
            wearIds: request.wearIds,
            prompt: request.prompt,
            imageUrl,
            generatedAt: now,
        };

        await this.generationDao.create(generation);

        return {
            generationId,
            imageUrl,
            generatedAt: now,
        };
    }
}
