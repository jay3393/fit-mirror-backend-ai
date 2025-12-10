// Mock Avatar DAO - In-memory implementation
import { Avatar } from '../types';
import { IAvatarDao } from './avatar.dao.interface';

export class MockAvatarDao implements IAvatarDao {
    private avatars: Map<string, Avatar> = new Map();

    async create(avatar: Avatar): Promise<Avatar> {
        this.avatars.set(avatar.avatarId, avatar);
        return avatar;
    }

    async findById(avatarId: string): Promise<Avatar | null> {
        return this.avatars.get(avatarId) || null;
    }

    async findByUserId(userId: string): Promise<Avatar[]> {
        const userAvatars: Avatar[] = [];
        this.avatars.forEach((avatar) => {
            if (avatar.userId === userId) {
                userAvatars.push(avatar);
            }
        });
        return userAvatars;
    }

    async delete(avatarId: string): Promise<boolean> {
        return this.avatars.delete(avatarId);
    }

    // Helper for testing - clear all data
    clear(): void {
        this.avatars.clear();
    }
}
