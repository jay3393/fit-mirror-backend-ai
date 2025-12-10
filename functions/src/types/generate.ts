// Generate Types

export interface GenerateRequest {
    userId: string;
    avatarId: string;
    wearIds: string[]; // Array of wear item IDs
    prompt?: string; // Optional styling guidance
}

export interface Generation {
    generationId: string;
    userId: string;
    avatarId: string;
    wearIds: string[];
    prompt?: string;
    imageUrl: string;
    generatedAt: string;
}

export interface GenerateResponse {
    generationId: string;
    imageUrl: string;
    generatedAt: string;
}
