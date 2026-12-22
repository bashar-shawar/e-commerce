import { AppError } from '../errors/app-error.js';
import * as cartService from '../services/cart.service.js';
export async function getUserShoppingCart(req, res) {
    const userId = req.userId;
    if (userId === undefined) {
        throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required');
    }
    const queryResult = await cartService.getUserShoppingCart(userId);
    return res.status(200).json({ success: true, cart: queryResult.rows });
}
//# sourceMappingURL=cart.controller.js.map