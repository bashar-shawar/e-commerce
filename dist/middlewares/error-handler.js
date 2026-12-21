import { AppError } from '../errors/app-error.js';
export const errorHandler = (error, _req, res, next) => {
    // If response has already started, delegate to Express.
    if (res.headersSent) {
        return next(error);
    }
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            success: false,
            error: {
                code: error.code,
                message: error.message,
                ...(error.details === undefined ? {} : { details: error.details }),
            },
        });
    }
    // express.json() reports malformed JSON with these properties.
    if (typeof error === 'object' &&
        error !== null &&
        'type' in error &&
        error.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            error: {
                code: 'INVALID_JSON',
                message: 'Request body must contain valid JSON',
            },
        });
    }
    console.error(error);
    return res.status(500).json({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
    });
};
//# sourceMappingURL=error-handler.js.map