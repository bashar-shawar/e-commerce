import type { CartItemRow } from '../models/cart.model.js';
export declare function getUserShoppingCart(userId: number): Promise<import("pg").QueryResult<CartItemRow>>;
export declare function addItemToCart(userId: number, productId: number, quantity: number): Promise<import("pg").QueryResult<any>>;
export declare function editItemQuantity(userId: number, cartItemId: number, newQuantity: number): Promise<import("pg").QueryResult<any>>;
export declare function deleteCartItem(userId: number, cartItemId: number): Promise<import("pg").QueryResult<any>>;
export declare function deleteAllCartItems(userId: number): Promise<import("pg").QueryResult<any>>;
//# sourceMappingURL=cart.service.d.ts.map