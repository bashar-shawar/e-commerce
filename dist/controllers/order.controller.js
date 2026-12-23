import { AppError } from '../errors/app-error.js';
import * as orderService from '../services/order.service.js';
import * as orderSchema from '../schemas/order.schema.js';
export async function createNewOrder(req, res) {
    const userId = req.userId;
    if (userId === undefined) {
        throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required');
    }
    const newOrder = await orderService.createNewOrder(userId);
    return res.status(201).json({
        success: true,
        message: 'Order created successfully',
        order: newOrder,
    });
}
export async function getAllUserOrders(req, res) {
    const userId = req.userId;
    if (userId === undefined) {
        throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required');
    }
    const userOrders = await orderService.getAllUserOrders(userId);
    return res.status(200).json({
        success: true,
        orders: userOrders.rows,
    });
}
export async function getOrderById(req, res) {
    const userId = req.userId;
    if (userId === undefined) {
        throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required');
    }
    const parseResult = orderSchema.orderIdSchema.safeParse(req.params.id);
    if (!parseResult.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Invalid order id');
    }
    const orderId = parseResult.data;
    const order = await orderService.getOrderById(userId, orderId);
    if (order.rowCount === 0) {
        throw new AppError(404, 'ORDER_NOT_FOUND', 'Order is not found');
    }
    return res.status(200).json({
        success: true,
        orders: order.rows,
    });
}
export async function editOrderStatus(req, res) {
    const orderIdSchemaParseResult = orderSchema.orderIdSchema.safeParse(req.params.id);
    if (!orderIdSchemaParseResult.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Invalid order ID');
    }
    const orderId = orderIdSchemaParseResult.data;
    const statusSchemaParseResult = orderSchema.editStatusSchema.safeParse(req.body);
    if (!statusSchemaParseResult.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Invalid status');
    }
    const newStatus = statusSchemaParseResult.data.status;
    const queryResult = await orderService.editOrderStatus(orderId, newStatus);
    if (queryResult.rowCount === 0) {
        throw new AppError(404, 'ORDER_NOT_FOUND', `Order with ID ${orderId} is not found`);
    }
    return res.status(200).json({ success: true, order: queryResult.rows[0] });
}
//# sourceMappingURL=order.controller.js.map