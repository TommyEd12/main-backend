import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '../src/database/schema';
import { sql } from 'drizzle-orm';
import { Dbs } from '../src/constants/dbs';

async function pushSchema() {
  const dbHost = process.env.DB_HOST || 'localhost';
  const connectionString: string =
    process.env.DATABASE_URL ||
    `postgresql://${Dbs.username}:${Dbs.password}@${dbHost}:${Dbs.port}/${Dbs.database}`;

  const pool = new Pool({
    connectionString,
  });

  const db = drizzle(pool, { schema });

  try {
    // Create goods table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS goods (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        "brandId" INTEGER,
        description TEXT,
        price REAL DEFAULT 0,
        "oldPrice" REAL DEFAULT 0
      )
    `);
    console.log('Schema pushed successfully!');
  } catch (error) {
    console.error('Error pushing schema:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

pushSchema();
