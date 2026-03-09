import { Inject, Injectable } from '@nestjs/common';
import { DrizzleAsyncProvider } from './drizzle-module/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as sc from './database/schema';
import { goodsTable } from './database/goods.entity';

@Injectable()
export class AppService {
  constructor(
    @Inject(DrizzleAsyncProvider) private db: NodePgDatabase<typeof sc>,
  ) {
    console.log('db', db);
  }
  async getHello() {
    const res = await this.db.select().from(goodsTable);

    return res;
  }
}
