import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { InsertOrderDto } from './dto/insert-order-dto';
import { RpcJwtAuthGuard } from 'src/rpc-jwt-auth-guard/rpc-jwt-auth.guard';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}
  @Get()
  findAll() {
    return this.ordersService.getAllOrders();
  }
  @Post()
  @UseGuards(RpcJwtAuthGuard)
  insertOrder(@Body() insertOrderDto: InsertOrderDto) {
    return this.ordersService.insertOrder(insertOrderDto);
  }
}
