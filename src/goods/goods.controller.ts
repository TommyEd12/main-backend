import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { GoodsService } from './goods.service';
import { DrizzleAsyncProvider } from 'src/drizzle-module/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as sc from '../database/schema';
import { goodsTable } from 'src/database/goods.entity';
import { Good } from './dto/good';
import { GoodOffer } from './dto/good-offer';

@Controller('goods')
export class GoodsController {
  constructor(
    private readonly goodsService: GoodsService,
    @Inject(DrizzleAsyncProvider) private db: NodePgDatabase<typeof sc>,
  ) {}
  @Get()
  findAll() {
    return this.db.select().from(goodsTable);
  }
  @Post('/insert')
  insertGood(@Body() insertGoodDto: Good) {
    return this.goodsService.insertOneGood(insertGoodDto);
  }
  @Post('/insert/with-offer')
  insertOfferGood(@Body() insertGoodOfferDto: GoodOffer) {
    return this.goodsService.insertGoodWithOffer(insertGoodOfferDto);
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.goodsService.getGoodFromDb(Number(id));
  }

  @Get(':id/with-offer')
  getOneWithOffer(@Param('id') id: string) {
    return this.goodsService.getGoodWithRandomOfferFromDb(Number(id));
  }
}
