import { AppError } from '../errors/app-error.js';
export function requireAdmin(req, _res, next) {
    if (req.userRole !== 'admin') {
        throw new AppError(403, 'FORBIDDEN', 'Only admins are allowed to do this operation');
    }
    next();
}
//# sourceMappingURL=requireAdmin.js.map