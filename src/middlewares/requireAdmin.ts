import type { Request, Response, NextFunction } from 'express'
import { AppError } from '../errors/app-error.js'

export function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  if (req.userRole !== 'admin') {
    throw new AppError(
      403,
      'FORBIDDEN',
      'Only admins are allowed to do this operation',
    )
  }

  next()
}
