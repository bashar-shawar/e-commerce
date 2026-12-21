import app from './app.js';
import initDatabase from './database/init.js';
import pool from './database/pool.js';
import { env } from './config/env.js';
async function startServer() {
    await initDatabase();
    app.listen(env.PORT, () => {
        console.log(`Listening on port: ${env.PORT}`);
    });
}
try {
    startServer();
}
catch (error) {
    console.error('Failed to start the server:', error);
    await pool.end();
    process.exitCode = 1;
}
//# sourceMappingURL=server.js.map