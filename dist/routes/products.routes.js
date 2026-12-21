import express from 'express';
import * as productsController from '../controllers/products.controller.js';
const router = express.Router();
router.get('/', productsController.getAllProducts);
router.get('/:id', productsController.getProductById);
router.post('/', productsController.createNewProduct);
router.put('/:id', productsController.updateProduct);
router.patch('/:id', productsController.updateProductFields);
router.delete('/:id', productsController.deleteProduct);
export default router;
//# sourceMappingURL=products.routes.js.map