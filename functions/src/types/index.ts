// Shared/Common Types

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: ErrorResponse;
}

export interface ErrorResponse {
    code: string;
    message: string;
    details?: Record<string, string[]>;
}

// Re-export all types
export * from './avatar';
export * from './wear';
export * from './generate';
