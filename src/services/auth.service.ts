import pool from '../database/pool.js'
import bcrypt from 'bcrypt'
import { env } from '../config/env.js'
import jwt from 'jsonwebtoken'

import { AppError } from '../errors/app-error.js'

export async function registerNewUser(
  name: string,
  email: string,
  password: string,
) {
  let queryResult

  try {
    const passwordHash = await bcrypt.hash(password, env.BCRYPT_ROUNDS)

    queryResult = await pool.query(
      `INSERT INTO users(name, email, password_hash, created_at) VALUES ($1, $2, $3, NOW()) RETURNING id, name, email, role`,
      [name, email, passwordHash],
    )
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === '23505' &&
      'constraint' in error &&
      error.constraint === 'uq_users_email'
    ) {
      throw new AppError(
        409,
        'EMAIL_ALREADY_EXISTS',
        'An account with this email already exists',
      )
    }

    throw error
  }

  const user = queryResult.rows[0]

  if (!user) {
    throw new AppError(500, 'USER_CREATION_FAILED', 'Could not create the user')
  }

  const accessToken = jwt.sign(
    { userId: user.id, userRole: user.role },
    env.JWT_SECRET,
    {
      expiresIn: env.JWT_EXPIRES_IN,
    },
  )

  return { user, accessToken }
}

export async function loginUser(email: string, password: string) {
  const queryResult = await pool.query(
    `SELECT id, name, email, password_hash, role FROM users WHERE email = $1`,
    [email],
  )

  if (queryResult.rowCount === 0) {
    throw new AppError(401, 'UNAUTHORIZED_USER', 'Invalid email or password')
  }

  const user = queryResult.rows[0]

  const validPassword = await bcrypt.compare(password, user.password_hash)

  if (!validPassword) {
    throw new AppError(401, 'UNAUTHORIZED_USER', 'Invalid email or password')
  }

  const accessToken = jwt.sign(
    { userId: user.id, userRole: user.role },
    env.JWT_SECRET,
    {
      expiresIn: env.JWT_EXPIRES_IN,
    },
  )

  const userDataWithoutPassword = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  }

  return { userDataWithoutPassword, accessToken }
}

export async function getUser(userId: number) {
  return pool.query(
    'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
    [userId],
  )
}
