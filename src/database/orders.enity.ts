import { real, varchar } from 'drizzle-orm/pg-core';
import { text } from 'drizzle-orm/pg-core';
import { pgEnum } from 'drizzle-orm/pg-core';
import { serial } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';

export const statusEnum = pgEnum('status', [
  'pending',
  'delivered',
  'cancelled',
]);

export const ordersTable = pgTable('orders', {
  id: serial('id').primaryKey(),
  status: statusEnum(),
  userId: integer(),
});
