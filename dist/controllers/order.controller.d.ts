import type { Request, Response } from 'express';
export declare function createNewOrder(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getAllUserOrders(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getOrderById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function editOrderStatus(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=order.controller.d.ts.map