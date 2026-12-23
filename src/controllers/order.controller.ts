import type { Request, Response } from 'express'
import { AppError } from '../errors/app-error.js'
import * as orderService from '../services/order.service.js'

export async function createNewOrder(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const newOrder = await orderService.createNewOrder(userId)

  return res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order: newOrder,
  })
}

export async function getAllUserOrders(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const userOrders = await orderService.getAllUserOrders(userId)

  const ordersById = new Map<
    number,
    {
      id: number
      totalPrice: string
      status: string
      createdAt: Date
      items: Array<{
        id: number
        productName: string
        unitPrice: string
        quantity: number
      }>
    }
  >()

  for (const row of userOrders.rows) {
    let order = ordersById.get(row.order_id)

    if (!order) {
      order = {
        id: row.order_id,
        totalPrice: row.total_price,
        status: row.status,
        createdAt: row.created_at,
        items: [],
      }
      ordersById.set(row.order_id, order)
    }

    order.items.push({
      id: row.item_id,
      productName: row.product_name,
      unitPrice: row.unit_price,
      quantity: row.quantity,
    })
  }

  return res.status(200).json({
    success: true,
    orders: Array.from(ordersById.values()),
  })
}
