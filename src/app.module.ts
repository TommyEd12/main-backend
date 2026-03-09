import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GoodsModule } from './goods/goods.module';
import { Dbs } from './constants/dbs';
import { ConfigModule } from '@nestjs/config';
import { schema } from './database/schema';
import { DrizzleModule } from './drizzle-module/drizzle.module';
import { drizzleProvider } from './drizzle-module/drizzle.provider';
import { OrdersModule } from './orders/orders.module';
import { AuthClientService } from './auth-cleint/auth-client.service';
import { AuthCleintModule } from './auth-cleint/auth-cleint.module';

@Module({
  imports: [
    GoodsModule,
    DrizzleModule,
    OrdersModule,
    AuthCleintModule,
    ConfigModule.forRoot({ isGlobal: true }),
  ],
  controllers: [AppController, AuthClientService],
  providers: [AppService, ...drizzleProvider],
})
export class AppModule {}
