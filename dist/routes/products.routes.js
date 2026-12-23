import express from 'express';
import * as productsController from '../controllers/products.controller.js';
import { authenticateJWT } from '../middlewares/authenticateJWT.js';
import { requireAdmin } from '../middlewares/requireAdmin.js';
const router = express.Router();
router.get('/', productsController.getAllProducts);
router.get('/:id', productsController.getProductById);
router.post('/', authenticateJWT, requireAdmin, productsController.createNewProduct);
router.put('/:id', authenticateJWT, requireAdmin, productsController.updateProduct);
router.patch('/:id', authenticateJWT, requireAdmin, productsController.updateProductFields);
router.delete('/:id', authenticateJWT, requireAdmin, productsController.deleteProduct);
export default router;
//# sourceMappingURL=products.routes.js.map