import { real } from 'drizzle-orm/pg-core';
import { text } from 'drizzle-orm/pg-core';
import { serial } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';

export const goodsTable = pgTable('goods', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  brandId: integer('brandId'),
  description: text('description'),
  price: real('price').default(0),
  images: text('images').array(),
  oldPrice: real('oldPrice').default(0),
});
