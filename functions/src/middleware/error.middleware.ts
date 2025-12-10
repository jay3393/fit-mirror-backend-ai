// Error Handling Middleware
import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
    statusCode?: number;
    code?: string;
}

export function errorHandler(
    err: AppError,
    _req: Request,
    res: Response,
    _next: NextFunction
): void {
    console.error('[Error]', err.message, err.stack);

    // Determine status code
    let statusCode = err.statusCode || 500;
    let code = err.code || 'INTERNAL_ERROR';

    // Map common error messages to appropriate status codes
    if (err.message.includes('not found')) {
        statusCode = 404;
        code = 'NOT_FOUND';
    } else if (err.message.includes('Unauthorized')) {
        statusCode = 403;
        code = 'FORBIDDEN';
    } else if (err.message.includes('required') || err.message.includes('Invalid')) {
        statusCode = 400;
        code = 'BAD_REQUEST';
    }

    res.status(statusCode).json({
        success: false,
        error: {
            code,
            message: err.message,
        },
    });
}

// 404 handler for undefined routes
export function notFoundHandler(_req: Request, res: Response): void {
    res.status(404).json({
        success: false,
        error: {
            code: 'NOT_FOUND',
            message: 'Endpoint not found',
        },
    });
}
