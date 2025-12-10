// AI Service Interface
export interface IAIService {
    generateOutfitImage(
        avatarImagePath: string,
        wearImagePaths: string[],
        prompt?: string
    ): Promise<string>; // Returns URL to generated image
}
