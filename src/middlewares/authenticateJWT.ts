import type { Request, Response, NextFunction } from 'express'
import { AppError } from '../errors/app-error.js'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export function authenticateJWT(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization

  const [scheme, token] = authHeader?.split(' ') ?? []

  if (scheme !== 'Bearer' || !token) {
    throw new AppError(401, 'UNAUTHORIZED', 'Invalid bearer token')
  }

  let decoded: string | jwt.JwtPayload

  try {
    decoded = jwt.verify(token, env.JWT_SECRET)
  } catch (error) {
    throw new AppError(401, 'INVALID_TOKEN', 'Invalid or expired token')
  }

  if (
    typeof decoded === 'string' ||
    typeof decoded.userId !== 'number' ||
    !Number.isInteger(decoded.userId) ||
    (decoded.userRole !== 'customer' && decoded.userRole !== 'admin')
  ) {
    throw new AppError(401, 'INVALID_TOKEN', 'Invalid token payload')
  }

  req.userId = decoded.userId
  req.userRole = decoded.userRole

  next()
}
