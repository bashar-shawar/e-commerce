import type { CartItemRow } from '../models/cart.model.js';
export declare function getUserShoppingCart(userId: number): Promise<import("pg").QueryResult<CartItemRow>>;
export declare function addItemToCart(userId: number, productId: number, quantity: number): Promise<import("pg").QueryResult<any>>;
//# sourceMappingURL=cart.service.d.ts.map