// Wear DAO Interface
import { WearItem } from '../types';

export interface IWearDao {
    create(wearItem: WearItem): Promise<WearItem>;
    findById(wearId: string): Promise<WearItem | null>;
    findByUserId(userId: string): Promise<WearItem[]>;
    delete(wearId: string): Promise<boolean>;
}
