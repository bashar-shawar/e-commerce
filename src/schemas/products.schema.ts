import { z } from 'zod'

const positiveIntegerQueryValue = (defaultValue: number, maxValue?: number) =>
  z.preprocess(
    (value) => (value === undefined ? String(defaultValue) : value),
    z
      .string()
      .regex(/^[1-9]\d*$/, 'Must be a positive integer')
      .transform(Number)
      .refine(Number.isSafeInteger, 'Value is too large')
      .refine(
        (value) => maxValue === undefined || value <= maxValue,
        `Value must be less than or equal to ${maxValue}`,
      ),
  )

export const pageSchema = positiveIntegerQueryValue(1)
export const limitSchema = positiveIntegerQueryValue(10, 1000)

// Accept only positive decimal integer IDs (for example: "12").
// Rejects values such as "1.0", "1e2", "0", and negative IDs.
export const productIdSchema = z
  .string()
  .regex(/^[1-9]\d*$/, 'Product ID must be a positive integer')
  .transform(Number)
  .refine(Number.isInteger, 'Product ID is too large')

export const createNewProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Product name should be at least two chars long')
    .max(255, 'product name can be only 255 chars long or less'),
  description: z.string().nullable().default(null), // this converts undefined to null
  price: z.coerce.number().gte(0, 'Product price should be 0 or more'),
  stock: z.coerce.number().int().gte(0, 'Product stock should be 0 or more'),
})

export const updateProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Product name should be at least two chars long')
    .max(255, 'product name can be only 255 chars long or less'),
  description: z.string().nullable().default(null), // this converts undefined to null
  price: z.coerce.number().gte(0, 'Product price should be 0 or more'),
  stock: z.coerce.number().int().gte(0, 'Product stock should be 0 or more'),
})

export const updateProductFieldsSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Product name should be at least two chars long')
      .max(255, 'product name can be only 255 chars long or less'),
    description: z.string().nullable(),
    price: z.coerce.number().gte(0, 'Product price should be 0 or more'),
    stock: z.coerce.number().int().gte(0, 'Product stock should be 0 or more'),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Send at least one field to update',
  })

export type ProductPatch = z.infer<typeof updateProductFieldsSchema>
