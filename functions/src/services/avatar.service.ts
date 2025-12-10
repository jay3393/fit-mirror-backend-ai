// Avatar Service - Business logic for avatar operations
import { v4 as uuidv4 } from 'uuid';
import { Avatar, AvatarUploadRequest, AvatarUploadResponse, AvatarListResponse, AvatarDeleteResponse } from '../types';
import { IAvatarDao } from '../dao';

export class AvatarService {
    constructor(private avatarDao: IAvatarDao) { }

    async uploadAvatar(request: AvatarUploadRequest): Promise<AvatarUploadResponse> {
        const avatarId = uuidv4();
        const now = new Date().toISOString();

        const avatar: Avatar = {
            avatarId,
            userId: request.userId,
            contentType: request.contentType,
            uploadedAt: now,
            // In real implementation, would save to Firebase Storage and store path
            imagePath: `avatars/${request.userId}/${avatarId}`,
        };

        await this.avatarDao.create(avatar);

        return { avatarId };
    }

    async listAvatars(userId: string): Promise<AvatarListResponse> {
        const avatars = await this.avatarDao.findByUserId(userId);

        return {
            avatars: avatars.map((a) => ({
                avatarId: a.avatarId,
                uploadedAt: a.uploadedAt,
            })),
        };
    }

    async deleteAvatar(avatarId: string, userId: string): Promise<AvatarDeleteResponse> {
        // Verify ownership before delete
        const avatar = await this.avatarDao.findById(avatarId);

        if (!avatar) {
            throw new Error('Avatar not found');
        }

        if (avatar.userId !== userId) {
            throw new Error('Unauthorized: Avatar does not belong to user');
        }

        const success = await this.avatarDao.delete(avatarId);
        return { success };
    }

    async getAvatar(avatarId: string): Promise<Avatar | null> {
        return this.avatarDao.findById(avatarId);
    }
}
