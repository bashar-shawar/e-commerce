import type { Product, ProductRow } from '../models/product.model.js';
import type { ProductPatch } from '../schemas/products.schema.js';
export declare function getProductsCount(): Promise<import("pg").QueryResult<any>>;
export declare function getAllProducts(limit: number, offset: number): Promise<import("pg").QueryResult<ProductRow>>;
export declare function getProductById(id: number): Promise<import("pg").QueryResult<ProductRow>>;
export declare function createNewProduct(name: string, description: string | null, price: number, stock: number): Promise<import("pg").QueryResult<ProductRow>>;
export declare function updateProduct(id: number, updatedProduct: Product): Promise<import("pg").QueryResult<ProductRow>>;
export declare function updateProductFields(id: number, patch: ProductPatch): Promise<import("pg").QueryResult<any>>;
export declare function deleteProduct(id: number): Promise<import("pg").QueryResult<any>>;
//# sourceMappingURL=products.service.d.ts.map