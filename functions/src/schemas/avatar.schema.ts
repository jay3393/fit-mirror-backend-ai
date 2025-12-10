// Zod Schemas for Request Validation
import { z } from 'zod';

// Avatar Upload Schema
export const avatarUploadSchema = z.object({
    userId: z.string().min(1, 'userId is required'),
    image: z.string().min(1, 'image is required'),
    contentType: z.string().regex(/^image\/(jpeg|png|gif|webp)$/, 'Invalid content type. Must be image/jpeg, image/png, image/gif, or image/webp'),
});

export type AvatarUploadInput = z.infer<typeof avatarUploadSchema>;
