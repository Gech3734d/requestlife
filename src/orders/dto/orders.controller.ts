
import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { FindOrdersQuery } from './dto/find-orders.query';
import { UpdateStatusDto } from './dto/update-status.dto';

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly orders: OrdersService,
  ) {}

  // Static route first
  @Get('pending')
  findPending() {
    return this.orders.findPending();
  }

  // GET /api/orders
  @Get()
  @Header('Cache-Control', 'no-store')
  findAll(@Query() query: FindOrdersQuery) {
    return this.orders.findAll(query);
  }

  // GET /api/orders/:id
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.orders.findOne(id);
  }

  // POST /api/orders
  @Post()
  @Header('Cache-Control', 'no-store')
  create(@Body() dto: CreateOrderDto) {
    return this.orders.create(dto);
  }

  // PATCH /api/orders/:id/status
  @Patch(':id/status')
  @Header('Cache-Control', 'no-store')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.orders.updateStatus(id, dto.status);
  }

  // DELETE /api/orders/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  cancel(
    @Param('id', ParseIntPipe) id: number,
  ): void {
    this.orders.cancel(id);
  }
}
