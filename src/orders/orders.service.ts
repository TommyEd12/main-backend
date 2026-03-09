import { Inject, Injectable, UseGuards } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DrizzleAsyncProvider } from 'src/drizzle-module/drizzle.provider';
import * as sc from '../database/schema';
import { ordersTable } from 'src/database/orders.enity';
import * as insertOrderDto from './dto/insert-order-dto';
import { RpcJwtAuthGuard } from 'src/rpc-jwt-auth-guard/rpc-jwt-auth.guard';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(DrizzleAsyncProvider) private db: NodePgDatabase<typeof sc>,
  ) {}
  getAllOrders() {
    return this.db.select().from(ordersTable);
  }
  insertOrder(insertOrderDto: insertOrderDto.InsertOrderDto) {
    const { status, userId } = insertOrderDto;
    console.log(status);
    return this.db.insert(ordersTable).values({ status, userId });
  }
}
