import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import { authenticateJWT } from '../middlewares/authenticateJWT.js';
const router = express.Router();
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', authenticateJWT, authController.getMe);
export default router;
//# sourceMappingURL=auth.routes.js.map