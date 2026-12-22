import pool from '../database/pool.js'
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
