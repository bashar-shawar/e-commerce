import { z } from 'zod';
export const registerNewUserSchema = z.object({
    name: z.string().min(2).max(150),
    email: z
        .string()
        .trim()
        .toLowerCase()
        .max(255, 'Email must be 255 chars or less')
        .pipe(z.email('Invalid email')),
    password: z
        .string()
        .min(6, 'Password must be at least 6 chars long')
        .max(32, 'Password must be 32 chars or less'),
});
export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .max(255, 'Email must be 255 chars or less')
        .pipe(z.email('Invalid email')),
    password: z
        .string()
        .min(6, 'Password must be at least 6 chars long')
        .max(32, 'Password must be 32 chars or less'),
});
//# sourceMappingURL=auth.schema.js.map