import type { OrderStatus } from '../schemas/order.schema.js';
export declare function createNewOrder(userId: number): Promise<any>;
export declare function getAllUserOrders(userId: number): Promise<import("pg").QueryResult<any>>;
export declare function getOrderById(userId: number, orderId: number): Promise<import("pg").QueryResult<any>>;
export declare function editOrderStatus(orderId: number, newStatus: OrderStatus): Promise<import("pg").QueryResult<any>>;
//# sourceMappingURL=order.service.d.ts.map