import type { Request, Response } from 'express'
import { AppError } from '../errors/app-error.js'
import * as orderService from '../services/order.service.js'

export async function createNewOrder(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const newOrder = await orderService.createNewOrder(userId)

  return res
    .status(201)
    .json({
      success: true,
      message: 'Order created successfully',
      order: newOrder,
    })
}
