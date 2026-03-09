import { real, varchar } from 'drizzle-orm/pg-core';
import { text } from 'drizzle-orm/pg-core';
import { serial } from 'drizzle-orm/pg-core';
import { integer } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';
import { goodsTable } from './goods.entity';
import { ordersTable } from './orders.enity';

export const orderGoodsTable = pgTable('orderGoods', {
  id: serial('id').primaryKey(),
  goodId: integer('goodId').references(() => goodsTable.id),
  quantity: integer('quantity').notNull(),
  orderId: integer('orderId').references(() => ordersTable.id),
});
