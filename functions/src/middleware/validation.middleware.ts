// Validation Middleware using Zod
import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError, ZodIssue } from 'zod';

export function validateBody<T>(schema: ZodSchema<T>) {
    return (req: Request, res: Response, next: NextFunction): void => {
        try {
            const validated = schema.parse(req.body);
            req.body = validated;
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const details: Record<string, string[]> = {};
                (error.issues as ZodIssue[]).forEach((issue: ZodIssue) => {
                    const path = issue.path.join('.');
                    if (!details[path]) {
                        details[path] = [];
                    }
                    details[path].push(issue.message);
                });

                res.status(400).json({
                    success: false,
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Request validation failed',
                        details,
                    },
                });
                return;
            }
            next(error);
        }
    };
}

export function validateParams<T>(schema: ZodSchema<T>) {
    return (req: Request, res: Response, next: NextFunction): void => {
        try {
            const validated = schema.parse(req.params);
            req.params = validated as Record<string, string>;
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const details: Record<string, string[]> = {};
                (error.issues as ZodIssue[]).forEach((issue: ZodIssue) => {
                    const path = issue.path.join('.');
                    if (!details[path]) {
                        details[path] = [];
                    }
                    details[path].push(issue.message);
                });

                res.status(400).json({
                    success: false,
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Parameter validation failed',
                        details,
                    },
                });
                return;
            }
            next(error);
        }
    };
}
