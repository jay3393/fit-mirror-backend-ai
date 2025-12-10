// DAO Factory - Dependency Injection for easy swapping between mock and real implementations
import { IAvatarDao } from './avatar.dao.interface';
import { IWearDao } from './wear.dao.interface';
import { IGenerationDao } from './generation.dao.interface';
import { MockAvatarDao } from './mock-avatar.dao';
import { MockWearDao } from './mock-wear.dao';
import { MockGenerationDao } from './mock-generation.dao';

export interface DaoFactory {
    avatarDao: IAvatarDao;
    wearDao: IWearDao;
    generationDao: IGenerationDao;
}

// Singleton instances for mock DAOs (persist data across requests in dev)
const mockAvatarDao = new MockAvatarDao();
const mockWearDao = new MockWearDao();
const mockGenerationDao = new MockGenerationDao();

// Create mock DAO factory
export function createMockDaoFactory(): DaoFactory {
    return {
        avatarDao: mockAvatarDao,
        wearDao: mockWearDao,
        generationDao: mockGenerationDao,
    };
}

// TODO: Create Firebase DAO factory when Firebase is set up
// export function createFirebaseDaoFactory(): DaoFactory {
//   return {
//     avatarDao: new FirebaseAvatarDao(),
//     wearDao: new FirebaseWearDao(),
//     generationDao: new FirebaseGenerationDao(),
//   };
// }

// Default to mock for development
export const daoFactory = createMockDaoFactory();
