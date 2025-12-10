// Generate Routes
import { Router, Request, Response, NextFunction } from 'express';
import { GenerateService } from '../services';
import { generateSchema } from '../schemas';
import { validateBody } from '../middleware';

export function createGenerateRoutes(generateService: GenerateService): Router {
    const router = Router();

    // POST /generate - Generate outfit visualization
    router.post(
        '/generate',
        validateBody(generateSchema),
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const result = await generateService.generateOutfit(req.body);
                res.status(200).json(result);
            } catch (error) {
                next(error);
            }
        }
    );

    return router;
}
