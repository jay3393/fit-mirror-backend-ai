// Mock Wear DAO - In-memory implementation
import { WearItem } from '../types';
import { IWearDao } from './wear.dao.interface';

export class MockWearDao implements IWearDao {
    private wearItems: Map<string, WearItem> = new Map();

    async create(wearItem: WearItem): Promise<WearItem> {
        this.wearItems.set(wearItem.wearId, wearItem);
        return wearItem;
    }

    async findById(wearId: string): Promise<WearItem | null> {
        return this.wearItems.get(wearId) || null;
    }

    async findByUserId(userId: string): Promise<WearItem[]> {
        const userItems: WearItem[] = [];
        this.wearItems.forEach((item) => {
            if (item.userId === userId) {
                userItems.push(item);
            }
        });
        return userItems;
    }

    async delete(wearId: string): Promise<boolean> {
        return this.wearItems.delete(wearId);
    }

    // Helper for testing - clear all data
    clear(): void {
        this.wearItems.clear();
    }
}
