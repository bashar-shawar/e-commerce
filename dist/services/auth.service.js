import pool from '../database/pool.js';
import bcrypt from 'bcrypt';
import { env } from '../config/env.js';
import jwt from 'jsonwebtoken';
import { AppError } from '../errors/app-error.js';
export async function registerNewUser(name, email, password) {
    let queryResult;
    try {
        const passwordHash = await bcrypt.hash(password, env.BCRYPT_ROUNDS);
        queryResult = await pool.query(`INSERT INTO users(name, email, password_hash, created_at) VALUES ($1, $2, $3, NOW()) RETURNING id, name, email`, [name, email, passwordHash]);
    }
    catch (error) {
        if (typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === '23505' &&
            'constraint' in error &&
            error.constraint === 'uq_users_email') {
            throw new AppError(409, 'EMAIL_ALREADY_EXISTS', 'An account with this email already exists');
        }
        throw error;
    }
    const user = queryResult.rows[0];
    if (!user) {
        throw new AppError(500, 'USER_CREATION_FAILED', 'Could not create the user');
    }
    const accessToken = jwt.sign({ userId: user.id }, env.JWT_SECRET, {
        expiresIn: env.JWT_EXPIRES_IN,
    });
    return { user, accessToken };
}
//# sourceMappingURL=auth.service.js.map