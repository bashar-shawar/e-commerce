import type { Request, Response } from 'express'
import * as authSchema from '../schemas/auth.schema.js'
import { AppError } from '../errors/app-error.js'
import * as authService from '../services/auth.service.js'

export async function register(req: Request, res: Response) {
  const registerParseResult = authSchema.registerNewUserSchema.safeParse(
    req.body,
  )

  if (!registerParseResult.success) {
    const details = registerParseResult.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }))

    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'User information is not correct',
      details,
    )
  }

  const { name, email, password } = registerParseResult.data

  const { user, accessToken } = await authService.registerNewUser(
    name,
    email,
    password,
  )

  return res.status(201).json({ success: true, user: user, token: accessToken })
}

export async function login(req: Request, res: Response) {
  const loginParseResult = authSchema.loginSchema.safeParse(req.body)

  if (!loginParseResult.success) {
    const details = loginParseResult.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }))

    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'Invalid login credentials',
      details,
    )
  }

  const { email, password } = loginParseResult.data

  const { userDataWithoutPassword, accessToken } = await authService.loginUser(
    email,
    password,
  )

  return res
    .status(200)
    .json({ success: true, user: userDataWithoutPassword, token: accessToken })
}

export async function getMe(req: Request, res: Response) {
  const userId = req.userId

  if (userId === undefined) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication is required')
  }

  const queryResult = await authService.getUser(userId)

  if (queryResult.rowCount === 0) {
    throw new AppError(
      404,
      'USER_NOT_FOUND',
      `User with ID ${userId} is not found`,
    )
  }

  return res.status(200).json({ success: true, data: queryResult.rows[0] })
}
