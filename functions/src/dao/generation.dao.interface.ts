// Generation DAO Interface
import { Generation } from '../types';

export interface IGenerationDao {
    create(generation: Generation): Promise<Generation>;
    findById(generationId: string): Promise<Generation | null>;
    findByUserId(userId: string): Promise<Generation[]>;
}
