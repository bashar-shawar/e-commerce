import type { Request, Response } from 'express'
import * as productSchemas from '../schemas/products.schema.js'
import * as productsService from '../services/products.service.js'
import { AppError } from '../errors/app-error.js'
import type { Product } from '../models/product.model.js'

export async function getAllProducts(req: Request, res: Response) {
  const pageParseResult = productSchemas.pageSchema.safeParse(req.query.page)
  if (!pageParseResult.success) {
    throw new AppError(400, 'INVALID_PAGE', 'Invalid page')
  }

  const limitParseResult = productSchemas.limitSchema.safeParse(req.query.limit)
  if (!limitParseResult.success) {
    throw new AppError(400, 'INVALID_LIMIT', 'Invalid limit')
  }

  const page = pageParseResult.data
  const limit = limitParseResult.data

  const offset = (page - 1) * limit
  if (!Number.isSafeInteger(offset)) {
    throw new AppError(400, 'INVALID_PAGE', 'Page is too large')
  }

  const products = await productsService.getAllProducts(limit, offset)

  const productsCountResult = await productsService.getProductsCount()
  const productsCount: number = Number(productsCountResult.rows[0].count)
  const totalPages: number = Math.ceil(productsCount / limit)

  const pagination = {
    currentPage: page,
    limit: limit,
    totalItems: productsCount,
    totalPages: totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  }

  return res
    .status(200)
    .json({ success: true, data: products.rows, pagination: pagination })
}

export async function getProductById(req: Request, res: Response) {
  const idResult = productSchemas.productIdSchema.safeParse(req.params.id)

  if (!idResult.success) {
    throw new AppError(400, 'INVALID_PRODUCT_ID', 'Invalid product ID')
  }

  const productId = idResult.data

  const queryResult = await productsService.getProductById(productId)

  if (queryResult.rowCount !== 1) {
    throw new AppError(
      404,
      'PRODUCT_NOT_FOUND',
      `Product with ID ${productId} is not found`,
    )
  }

  return res.status(200).json({ success: true, data: queryResult.rows[0] })
}

export async function createNewProduct(req: Request, res: Response) {
  const parseResult = productSchemas.createNewProductSchema.safeParse(req.body)

  if (!parseResult.success) {
    const details = parseResult.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }))

    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'Product information is not correct',
      details,
    )
  }

  const { name, description, price, stock } = parseResult.data

  const queryResult = await productsService.createNewProduct(
    name,
    description,
    price,
    stock,
  )

  return res.status(201).json({
    success: true,
    message: 'Product inserted successfully',
    data: queryResult.rows[0],
  })
}

export async function updateProduct(req: Request, res: Response) {
  const idResult = productSchemas.productIdSchema.safeParse(req.params.id)

  if (!idResult.success) {
    throw new AppError(400, 'INVALID_PRODUCT_ID', 'Invalid product ID')
  }

  const productId = idResult.data

  const parseResult = productSchemas.updateProductSchema.safeParse(req.body)

  if (!parseResult.success) {
    const details = parseResult.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }))

    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'Product information is not correct',
      details,
    )
  }

  const { name, description, price, stock } = parseResult.data

  const updatedProduct: Product = {
    name: name,
    description: description,
    price: price,
    stock: stock,
  }

  const queryResult = await productsService.updateProduct(
    productId,
    updatedProduct,
  )

  if (queryResult.rowCount !== 1) {
    throw new AppError(
      404,
      'PRODUCT_NOT_FOUND',
      `Product with ID ${productId} is not found`,
    )
  }

  return res.status(200).json({ success: true, data: queryResult.rows[0] })
}

export async function updateProductFields(req: Request, res: Response) {
  const idResult = productSchemas.productIdSchema.safeParse(req.params.id)

  if (!idResult.success) {
    throw new AppError(400, 'INVALID_PRODUCT_ID', 'Invalid product id')
  }

  const productId = idResult.data

  const parseResult = productSchemas.updateProductFieldsSchema.safeParse(
    req.body,
  )

  if (!parseResult.success) {
    const details = parseResult.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }))

    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'Product information is not correct',
      details,
    )
  }

  const patch: productSchemas.ProductPatch = parseResult.data

  const queryResult = await productsService.updateProductFields(
    productId,
    patch,
  )

  if (queryResult.rowCount !== 1) {
    throw new AppError(
      404,
      'PRODUCT_NOT_FOUND',
      `Product with ID ${productId} is not found`,
    )
  }

  return res.status(200).json({ success: true, data: queryResult.rows[0] })
}

export async function deleteProduct(req: Request, res: Response) {
  const idResult = productSchemas.productIdSchema.safeParse(req.params.id)

  if (!idResult.success) {
    throw new AppError(400, 'INVALID_PRODUCT_ID', 'Invalid product ID')
  }

  const productId = idResult.data

  const result = await productsService.deleteProduct(productId)

  if (result.rowCount === 0) {
    throw new AppError(
      404,
      'PRODUCT_NOT_FOUND',
      `Product with ID ${productId} is not found`,
    )
  }

  return res.status(204).end()
}
