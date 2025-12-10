// Avatar Types

export interface Avatar {
    avatarId: string;
    userId: string;
    uploadedAt: string;
    contentType: string;
    // In real implementation, would include storage path
    imagePath?: string;
}

export interface AvatarUploadRequest {
    userId: string;
    image: string; // Base64 encoded
    contentType: string;
}

export interface AvatarUploadResponse {
    avatarId: string;
}

export interface AvatarListResponse {
    avatars: Array<{
        avatarId: string;
        uploadedAt: string;
    }>;
}

export interface AvatarDeleteResponse {
    success: boolean;
}
