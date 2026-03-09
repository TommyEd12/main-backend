import { Module } from '@nestjs/common';
import { GoodsService } from './goods.service';
import { GoodsController } from './goods.controller';
import { drizzleProvider } from 'src/drizzle-module/drizzle.provider';
import { CheckTimeHandlerService } from 'src/handlers/logging-handler';
import { CheckDataHandlerService } from 'src/handlers/check-data-hander';

@Module({
  controllers: [GoodsController],
  providers: [
    GoodsService,
    ...drizzleProvider,
    CheckTimeHandlerService,
    CheckDataHandlerService,
  ],
})
export class GoodsModule {}
