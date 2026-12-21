import pool from '../database/pool.js'
import type { Product, ProductRow } from '../models/product.model.js'
import type { ProductPatch } from '../schemas/products.schema.js'

export async function getProductsCount() {
  return await pool.query('SELECT COUNT(*) FROM products')
}

export async function getAllProducts(limit: number, offset: number) {
  return await pool.query<ProductRow>(
    `
      SELECT id, name, description, price, stock
      FROM products
      ORDER BY id ASC
      LIMIT $1
      OFFSET $2
    `,
    [limit, offset],
  )
}

export async function getProductById(id: number) {
  return await pool.query<ProductRow>(
    'SELECT id, name, description, price, stock FROM products WHERE id = $1',
    [id],
  )
}

export async function createNewProduct(
  name: string,
  description: string | null,
  price: number,
  stock: number,
) {
  return await pool.query<ProductRow>(
    'insert into products (name, description, price, stock, created_at) values ($1, $2, $3, $4, NOW()) returning id, name, description, price, stock',
    [name, description, price, stock],
  )
}

export async function updateProduct(id: number, updatedProduct: Product) {
  return await pool.query<ProductRow>(
    'UPDATE products SET name = $1, description = $2, price = $3, stock = $4 WHERE id = $5 RETURNING id, name, description, price, stock',
    [
      updatedProduct.name,
      updatedProduct.description,
      updatedProduct.price,
      updatedProduct.stock,
      id,
    ],
  )
}

export async function updateProductFields(id: number, patch: ProductPatch) {
  const columns = {
    name: 'name',
    description: 'description',
    price: 'price',
    stock: 'stock',
  } as const

  const values: unknown[] = []
  const setClauses: string[] = []

  for (let field of Object.keys(columns) as Array<keyof typeof columns>) {
    if (patch[field] !== undefined) {
      values.push(patch[field])
      setClauses.push(`${columns[field]} = $${values.length}`)
    }
  }

  values.push(id)

  const query = `
    UPDATE products 
    SET ${setClauses.join(', ')} 
    WHERE id = $${values.length} 
    RETURNING id, name, description, price, stock
  `

  return await pool.query(query, values)
}

export async function deleteProduct(id: number) {
  return await pool.query('DELETE FROM products WHERE id = $1', [id])
}
