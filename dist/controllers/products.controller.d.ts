import type { Request, Response } from 'express';
export declare function getAllProducts(_req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getProductById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function createNewProduct(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function updateProduct(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function updateProductFields(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function deleteProduct(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=products.controller.d.ts.map