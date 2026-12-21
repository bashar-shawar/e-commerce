import 'dotenv/config';
import { z } from 'zod';
const envSchema = z.object({
    PORT: z.coerce.number().gte(1).lte(65535).default(3000),
    DATABASE_URL: z.url(),
});
const result = envSchema.safeParse(process.env);
if (!result.success) {
    console.error('Invalid environment variables');
    console.error(result.error);
    process.exit(1);
}
export const env = result.data;
//# sourceMappingURL=env.js.map