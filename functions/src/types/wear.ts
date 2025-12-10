// Wear/Wardrobe Types

export interface WearMetadata {
    product_name: string;
    brand: string;
    type: string; // shirt, pants, jacket, shoes, accessory, ring, hat, etc.
    price?: number;
    product_url?: string;
}

export interface WearItem {
    wearId: string;
    userId: string;
    metadata: WearMetadata;
    uploadedAt: string;
    contentType: string;
    // In real implementation, would include storage path
    imagePath?: string;
}

export interface WearUploadRequest {
    userId: string;
    image: string; // Base64 encoded
    contentType: string;
    metadata: WearMetadata;
}

export interface WearUploadResponse {
    wearId: string;
    metadata: WearMetadata;
    uploadedAt: string;
}

export interface WardrobeResponse {
    items: Array<{
        wearId: string;
        metadata: WearMetadata;
        uploadedAt: string;
    }>;
}

export interface WearDeleteResponse {
    success: boolean;
}
