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

export async function editItemQuantity(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const cartItemIdParseResult = cartSchema.cartItemIdSchema.safeParse(
    req.params.id,
  )

  if (!cartItemIdParseResult.success) {
    throw new AppError(400, 'INVALID_CART_ITEM_ID', 'Invalid cart item ID')
  }

  const cartItemId = cartItemIdParseResult.data

  const quantityParseResult = cartSchema.quantitySchema.safeParse(
    req.body.quantity,
  )

  if (!quantityParseResult.success) {
    throw new AppError(400, 'INVALID_QUANTITY', 'Invalid quantity')
  }

  const quantity = quantityParseResult.data

  const queryResult = await cartService.editItemQuantity(
    userId,
    cartItemId,
    quantity,
  )

  if (queryResult.rowCount === 0) {
    throw new AppError(404, 'CART_ITEM_NOT_FOUND', 'Cart item not found')
  }

  return res.status(200).json({ success: true, item: queryResult.rows[0] })
}

export async function deleteCartItem(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const cartItemIdParseResult = cartSchema.cartItemIdSchema.safeParse(
    req.params.id,
  )

  if (!cartItemIdParseResult.success) {
    throw new AppError(400, 'INVALID_CART_ITEM_ID', 'Invalid cart item ID')
  }

  const cartItemId = cartItemIdParseResult.data

  const queryResult = await cartService.deleteCartItem(userId, cartItemId)

  if (queryResult.rowCount === 0) {
    throw new AppError(404, 'CART_ITEM_NOT_FOUND', 'Cart item not found')
  }

  return res.status(204).end()
}

export async function deleteAllCartItems(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  await cartService.deleteAllCartItems(userId)

  return res.status(204).end()
}
