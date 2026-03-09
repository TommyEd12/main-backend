import { goodsOffersTable } from './goods-offers.entity';
import { goodsTable } from './goods.entity';
import { orderGoodsTable } from './order-goods.enity';
import { ordersTable } from './orders.enity';

export const schema = {
  goodsTable,
  ordersTable,
  orderGoodsTable,
  goodsOffersTable,
};
export type Schema = typeof schema;
