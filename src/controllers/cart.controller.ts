import type { Request, Response } from 'express'
import { AppError } from '../errors/app-error.js'
import * as cartService from '../services/cart.service.js'
import * as cartSchema from '../schemas/cart.schema.js'

export async function getUserShoppingCart(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const queryResult = await cartService.getUserShoppingCart(userId)

  return res.status(200).json({ success: true, cart: queryResult.rows })
}

export async function addItemToCart(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const parseResult = cartSchema.addItemToCartSchema.safeParse(req.body)

  if (!parseResult.success) {
    const details = parseResult.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }))

    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'Product ID and quantity is not correct',
      details,
    )
  }

  const { productId, quantity } = parseResult.data

  const queryResult = await cartService.addItemToCart(
    userId,
    productId,
    quantity,
  )

  return res.status(201).json({ success: true, item: queryResult.rows[0] })
}
