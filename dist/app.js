import express from 'express';
import productsRoutes from './routes/products.routes.js';
import authRoutes from './routes/auth.routes.js';
import cartRoutes from './routes/cart.routes.js';
import orderRoutes from './routes/order.routes.js';
import { errorHandler } from './middlewares/error-handler.js';
const app = express();
app.use(express.json({ limit: '10kb' }));
app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});
app.use('/api/products', productsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map