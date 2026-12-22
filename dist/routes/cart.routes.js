import express from 'express';
import { authenticateJWT } from '../middlewares/authenticateJWT.js';
import * as cartController from '../controllers/cart.controller.js';
const router = express.Router();
router.get('/', authenticateJWT, cartController.getUserShoppingCart);
router.post('/items', authenticateJWT, cartController.addItemToCart);
router.patch('/items/:id', authenticateJWT, cartController.editItemQuantity);
router.delete('/items/:id', authenticateJWT, cartController.deleteCartItem);
router.delete('/', authenticateJWT, cartController.deleteAllCartItems);
export default router;
//# sourceMappingURL=cart.routes.js.map