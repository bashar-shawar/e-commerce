import { z } from 'zod';
export const orderIdSchema = z.coerce
    .number()
    .int('Order ID is too large')
    .min(1, 'Order ID must be a positive integer');
//# sourceMappingURL=order.schema.js.map