// Zod Schemas for Generate Request Validation
import { z } from 'zod';

// Generate Schema
export const generateSchema = z.object({
    userId: z.string().min(1, 'userId is required'),
    avatarId: z.string().min(1, 'avatarId is required'),
    wearIds: z.array(z.string().min(1)).min(1, 'At least one wearId is required'),
    prompt: z.string().optional(),
});

export type GenerateInput = z.infer<typeof generateSchema>;
