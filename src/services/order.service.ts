import pool from '../database/pool.js'
import { AppError } from '../errors/app-error.js'
import type { OrderStatus } from '../schemas/order.schema.js'

export async function createNewOrder(userId: number) {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    // make sure cart not empty and have item/s
    const cartItems = await client.query(
      `
      SELECT ci.product_id, ci.quantity, p.name, p.price, p.stock
      FROM cart_items ci
      INNER JOIN products p ON p.id = ci.product_id
      WHERE ci.user_id = $1
      ORDER BY p.id 
      FOR UPDATE OF ci, p
      `,
      [userId],
    )

    if (cartItems.rowCount === 0) {
      throw new AppError(
        400,
        'EMPTY_CART',
        'Can not make order with no items in the cart',
      )
    }

    for (let item of cartItems.rows) {
      if (item.quantity > item.stock) {
        throw new AppError(
          400,
          'INSUFFICIENT_STOCK',
          `The product ${item.name} quantity (${item.quantity}) is more than what is available in the stock (${item.stock})`,
        )
      }
    }

    let totalPrice: number = 0
    for (let item of cartItems.rows) {
      totalPrice += Number(item.price) * item.quantity
    }

    const newOrder = await client.query(
      `INSERT INTO orders (user_id, total_price) VALUES ($1, $2) RETURNING id, user_id, total_price, status, created_at`,
      [userId, totalPrice],
    )

    for (let item of cartItems.rows) {
      await client.query(
        `
        INSERT INTO order_items (order_id, product_id, quantity, product_name, unit_price)
        VALUES ($1, $2, $3, $4, $5)
        `,
        [
          newOrder.rows[0].id,
          item.product_id,
          item.quantity,
          item.name,
          item.price,
        ],
      )
    }

    for (let item of cartItems.rows) {
      const result = await client.query(
        `
        UPDATE products 
        SET stock = stock - $1
        WHERE id = $2 AND stock >= $1
        `,
        [item.quantity, item.product_id],
      )

      if (result.rowCount !== 1) {
        throw new AppError(
          409,
          'INSUFFICIENT_STOCK',
          `Insufficient stock for product ${item.name}`,
        )
      }
    }

    await client.query('DELETE FROM cart_items WHERE user_id = $1', [userId])

    await client.query('COMMIT')

    return newOrder.rows[0]
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export async function getAllUserOrders(userId: number) {
  return await pool.query(
    `
    SELECT 
      o.id AS order_id,
      o.total_price,
      o.status,
      o.created_at,
      oi.id AS item_id,
      oi.product_name,
      oi.unit_price,
      oi.quantity
    FROM orders o
    INNER JOIN order_items oi ON oi.order_id = o.id
    WHERE o.user_id = $1 
    ORDER BY o.created_at DESC, o.id DESC, oi.id ASC
    `,
    [userId],
  )
}

export async function getOrderById(userId: number, orderId: number) {
  return await pool.query(
    `
    SELECT 
      o.id AS order_id,
      o.total_price,
      o.status,
      o.created_at,
      oi.id AS item_id,
      oi.product_name,
      oi.unit_price,
      oi.quantity
    FROM orders o
    INNER JOIN order_items oi ON oi.order_id = o.id
    WHERE o.user_id = $1 AND o.id = $2
    ORDER BY o.created_at DESC, o.id DESC, oi.id ASC
    `,
    [userId, orderId],
  )
}

export async function editOrderStatus(orderId: number, newStatus: OrderStatus) {
  return await pool.query(
    `
    UPDATE orders 
    SET status = $1 
    WHERE id = $2
    RETURNING id, user_id, total_price, status
    `,
    [newStatus, orderId],
  )
}
