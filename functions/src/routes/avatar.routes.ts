// Avatar Routes
import { Router, Request, Response, NextFunction } from 'express';
import { AvatarService } from '../services';
import { avatarUploadSchema } from '../schemas';
import { validateBody } from '../middleware';

export function createAvatarRoutes(avatarService: AvatarService): Router {
    const router = Router();

    // POST /upload/avatar - Upload a new avatar
    router.post(
        '/upload/avatar',
        validateBody(avatarUploadSchema),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const result = await avatarService.uploadAvatar(req.body);
                res.status(200).json(result);
            } catch (error) {
                next(error);
            }
        }
    );

    // GET /:userId/avatars - List all avatars for a user
    router.get(
        '/:userId/avatars',
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { userId } = req.params;
                const result = await avatarService.listAvatars(userId);
                res.status(200).json(result);
            } catch (error) {
                next(error);
            }
        }
    );

    // DELETE /:userId/avatars/:avatarId - Delete an avatar
    router.delete(
        '/:userId/avatars/:avatarId',
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { userId, avatarId } = req.params;
                const result = await avatarService.deleteAvatar(avatarId, userId);
                res.status(200).json(result);
            } catch (error) {
                next(error);
            }
        }
    );

    return router;
}
