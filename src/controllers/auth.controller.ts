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
