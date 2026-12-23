import { z } from 'zod'

export const orderIdSchema = z.coerce
  .number()
  .int('Order ID is too large')
  .min(1, 'Order ID must be a positive integer')

const ORDER_STATUSES = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const editStatusSchema = z.object({
  status: z.enum(
    ORDER_STATUSES,
    'Status should only be one of the following: pending, processing, shipped, delivered, cancelled',
  ),
})
