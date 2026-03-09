import { text } from 'drizzle-orm/pg-core';
import { serial } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';

export const brandsTable = pgTable('brands', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
});
