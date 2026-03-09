import { defineConfig } from 'drizzle-kit';
import { Dbs } from './src/constants/dbs';

const dbHost = process.env.DB_HOST || 'localhost';
const connectionString =
  process.env.DATABASE_URL ||
  ``;

export default defineConfig({
  dialect: 'postgresql',
  schema: [
    './src/database/goods.entity.ts',
    './src/database/orders.enity.ts',
    './src/database/order-goods.enity.ts',
    './src/database/goods-offers.entity.ts',
    './src/database/brands.entity.ts',
  ],
  out: './drizzle',
  dbCredentials: {
    url: connectionString,
  },
});
