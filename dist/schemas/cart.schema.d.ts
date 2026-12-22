import { z } from 'zod';
export declare const addItemToCartSchema: z.ZodObject<{
    productId: z.ZodNumber;
    quantity: z.ZodNumber;
}, z.core.$strip>;
export declare const cartItemIdSchema: z.ZodCoercedNumber<unknown>;
export declare const quantitySchema: z.ZodNumber;
//# sourceMappingURL=cart.schema.d.ts.map