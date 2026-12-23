import express from 'express';
import * as orderController from '../controllers/order.controller.js';
import { authenticateJWT } from '../middlewares/authenticateJWT.js';
const router = express.Router();
router.post('/', authenticateJWT, orderController.createNewOrder);
export default router;
//# sourceMappingURL=order.routes.js.map