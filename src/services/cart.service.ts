import pool from '../database/pool.js'
import { AppError } from '../errors/app-error.js'
import type { CartItemRow } from '../models/cart.model.js'

export async function getUserShoppingCart(userId: number) {
  return await pool.query<CartItemRow>(
    `
    SELECT ci.product_id AS productId, p.name AS productName, p.price, ci.quantity
    FROM cart_items ci
    INNER JOIN products p ON p.id = ci.product_id
    WHERE ci.user_id = $1
    ORDER BY ci.product_id
    `,
    [userId],
  )
}

export async function addItemToCart(
  userId: number,
  productId: number,
  quantity: number,
) {
  try {
    return await pool.query(
      `
      INSERT INTO cart_items (user_id, product_id, quantity)
      VALUES ($1, $2, $3)
      RETURNING id, user_id, product_id, quantity
      `,
      [userId, productId, quantity],
    )
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === '23505' &&
      'constraint' in error &&
      error.constraint === 'uq_cart_items_user_id_product_id'
    ) {
      throw new AppError(
        409,
        'ITEM_ALREADY_IN_THE_CART',
        'The item you want to add already exists in the cart',
      )
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === '23503' &&
      'constraint' in error &&
      error.constraint === 'fk_cart_items_products'
    ) {
      throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Product not found')
    }

    throw error
  }
}

export async function editItemQuantity(
  userId: number,
  cartItemId: number,
  newQuantity: number,
) {
  return await pool.query(
    `
    UPDATE cart_items
    SET quantity = $1
    WHERE user_id = $2 AND id = $3
    RETURNING id, user_id, product_id, quantity
    `,
    [newQuantity, userId, cartItemId],
  )
}

export async function deleteCartItem(userId: number, cartItemId: number) {
  return await pool.query(
    'DELETE FROM cart_items WHERE user_id = $1 AND id = $2',
    [userId, cartItemId],
  )
}

export async function deleteAllCartItems(userId: number) {
  return await pool.query('DELETE FROM cart_items WHERE user_id = $1', [userId])
}
