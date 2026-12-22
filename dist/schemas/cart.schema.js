import { z } from 'zod';
export const addItemToCartSchema = z.object({
    productId: z
        .number()
        .int('Product ID is too large')
        .min(1, 'Product ID must be a positive integer'),
    quantity: z
        .number()
        .int('Quantity is too large')
        .min(1, 'Quantity must be a positive integer'),
});
export const cartItemIdSchema = z.coerce
    .number()
    .int('Cart item ID ts too large')
    .min(1, 'CartItem ID must be a positive integer');
export const quantitySchema = z
    .number()
    .int('Quantity is too large')
    .min(1, 'Quantity must be a positive integer');
//# sourceMappingURL=cart.schema.js.map