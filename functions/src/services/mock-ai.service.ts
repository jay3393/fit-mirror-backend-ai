// Mock AI Service - Simulates Gemini Imagen API
import { IAIService } from './ai.service.interface';
import { v4 as uuidv4 } from 'uuid';

export class MockAIService implements IAIService {
    private readonly baseUrl = 'https://placeholder.fitmirror.dev/generated';
    private readonly simulatedDelayMs: number;

    constructor(simulatedDelayMs = 500) {
        this.simulatedDelayMs = simulatedDelayMs;
    }

    async generateOutfitImage(
        avatarImagePath: string,
        wearImagePaths: string[],
        prompt?: string
    ): Promise<string> {
        // Log inputs for debugging
        console.log('[MockAIService] Generate request:', {
            avatarImagePath,
            wearImagePaths,
            prompt,
        });

        // Simulate processing delay
        await this.delay(this.simulatedDelayMs);

        // Generate deterministic placeholder URL
        const generationId = uuidv4();
        const imageUrl = `${this.baseUrl}/${generationId}.png`;

        console.log('[MockAIService] Generated image URL:', imageUrl);

        return imageUrl;
    }

    private delay(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}

// Singleton instance
export const mockAIService = new MockAIService();
