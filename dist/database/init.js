import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import pool from './pool.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export default async function initDatabase() {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const initDatabaseQuery = await fs.readFile(schemaPath, 'utf-8');
    await pool.query(initDatabaseQuery);
}
//# sourceMappingURL=init.js.map