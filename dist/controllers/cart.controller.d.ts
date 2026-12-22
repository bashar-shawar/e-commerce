import type { Request, Response } from 'express';
export declare function getUserShoppingCart(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function addItemToCart(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function editItemQuantity(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function deleteCartItem(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function deleteAllCartItems(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=cart.controller.d.ts.map