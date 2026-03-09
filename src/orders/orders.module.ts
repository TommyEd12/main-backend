import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { drizzleProvider } from 'src/drizzle-module/drizzle.provider';

import { AuthCleintModule } from 'src/auth-cleint/auth-cleint.module';

@Module({
  imports: [AuthCleintModule],
  controllers: [OrdersController],
  providers: [OrdersService, ...drizzleProvider],
})
export class OrdersModule {}
