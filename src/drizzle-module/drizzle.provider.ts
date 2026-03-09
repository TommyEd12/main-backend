import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '../database/schema';
import { sql } from 'drizzle-orm';

import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Dbs } from '../constants/dbs';

export const DrizzleAsyncProvider = 'DrizzleAsyncProvider';

export const drizzleProvider = [
  {
    provide: DrizzleAsyncProvider,
    useFactory: () => {
      const connectionString: string = process.env.DATABASE_URL || ' ';

      const pool = new Pool({
        connectionString,
      });

      const db = drizzle(pool, { schema }) as NodePgDatabase<typeof schema>;

      return db;
    },
  },
];
