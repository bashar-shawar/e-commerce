import { z } from 'zod';
export declare const orderIdSchema: z.ZodCoercedNumber<unknown>;
declare const ORDER_STATUSES: readonly ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
export type OrderStatus = (typeof ORDER_STATUSES)[number];
export declare const editStatusSchema: z.ZodObject<{
    status: z.ZodEnum<{
        cancelled: "cancelled";
        delivered: "delivered";
        pending: "pending";
        processing: "processing";
        shipped: "shipped";
    }>;
}, z.core.$strip>;
export {};
//# sourceMappingURL=order.schema.d.ts.map