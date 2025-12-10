// Zod Schemas for Wear/Wardrobe Request Validation
import { z } from 'zod';

// Wear Metadata Schema
export const wearMetadataSchema = z.object({
    product_name: z.string().min(1, 'product_name is required'),
    brand: z.string().min(1, 'brand is required'),
    type: z.string().min(1, 'type is required'),
    price: z.number().positive().optional(),
    product_url: z.string().url('product_url must be a valid URL').optional(),
});

// Wear Upload Schema
export const wearUploadSchema = z.object({
    userId: z.string().min(1, 'userId is required'),
    image: z.string().min(1, 'image is required'),
    contentType: z.string().regex(/^image\/(jpeg|png|gif|webp)$/, 'Invalid content type. Must be image/jpeg, image/png, image/gif, or image/webp'),
    metadata: wearMetadataSchema,
});

export type WearUploadInput = z.infer<typeof wearUploadSchema>;
export type WearMetadataInput = z.infer<typeof wearMetadataSchema>;
