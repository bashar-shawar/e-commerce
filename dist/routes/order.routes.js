import express from 'express';
import * as orderController from '../controllers/order.controller.js';
import { authenticateJWT } from '../middlewares/authenticateJWT.js';
import { requireAdmin } from '../middlewares/requireAdmin.js';
const router = express.Router();
router.post('/', authenticateJWT, orderController.createNewOrder);
router.get('/', authenticateJWT, orderController.getAllUserOrders);
router.get('/:id', authenticateJWT, orderController.getOrderById);
router.patch('/:id/status', authenticateJWT, requireAdmin, orderController.editOrderStatus);
export default router;
//# sourceMappingURL=order.routes.js.map