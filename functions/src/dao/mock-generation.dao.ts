// Mock Generation DAO - In-memory implementation
import { Generation } from '../types';
import { IGenerationDao } from './generation.dao.interface';

export class MockGenerationDao implements IGenerationDao {
    private generations: Map<string, Generation> = new Map();

    async create(generation: Generation): Promise<Generation> {
        this.generations.set(generation.generationId, generation);
        return generation;
    }

    async findById(generationId: string): Promise<Generation | null> {
        return this.generations.get(generationId) || null;
    }

    async findByUserId(userId: string): Promise<Generation[]> {
        const userGenerations: Generation[] = [];
        this.generations.forEach((generation) => {
            if (generation.userId === userId) {
                userGenerations.push(generation);
            }
        });
        return userGenerations;
    }

    // Helper for testing - clear all data
    clear(): void {
        this.generations.clear();
    }
}
