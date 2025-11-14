import { drizzle } from 'drizzle-orm/node-postgres';
import { env } from '$env/dynamic/private';
import { Pool } from 'pg';

if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

const pool = new Pool({
    connectionString: env.DATABASE_URL,
});

// const client = postgres(env.DATABASE_URL);

export const db = drizzle(pool);
