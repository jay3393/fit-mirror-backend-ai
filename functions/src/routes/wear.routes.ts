// Wear/Wardrobe Routes
import { Router, Request, Response, NextFunction } from 'express';
import { WearService } from '../services';
import { wearUploadSchema } from '../schemas';
import { validateBody } from '../middleware';

export function createWearRoutes(wearService: WearService): Router {
    const router = Router();

    // POST /upload/wear - Upload a new wear item
    router.post(
        '/upload/wear',
        validateBody(wearUploadSchema),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const result = await wearService.uploadWear(req.body);
                res.status(200).json(result);
            } catch (error) {
                next(error);
            }
        }
    );

    // GET /:userId/wardrobe - List all wardrobe items for a user
    router.get(
        '/:userId/wardrobe',
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { userId } = req.params;
                const result = await wearService.listWardrobe(userId);
                res.status(200).json(result);
            } catch (error) {
                next(error);
            }
        }
    );

    // DELETE /:userId/wardrobe/:wearId - Delete a wardrobe item
    router.delete(
        '/:userId/wardrobe/:wearId',
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { userId, wearId } = req.params;
                const result = await wearService.deleteWear(wearId, userId);
                res.status(200).json(result);
            } catch (error) {
                next(error);
            }
        }
    );

    return router;
}
