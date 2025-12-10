// Avatar DAO Interface
import { Avatar } from '../types';

export interface IAvatarDao {
    create(avatar: Avatar): Promise<Avatar>;
    findById(avatarId: string): Promise<Avatar | null>;
    findByUserId(userId: string): Promise<Avatar[]>;
    delete(avatarId: string): Promise<boolean>;
}
