
import {
  Body,
  Controller,
  Get,
  Header,
  Headers,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';

import { RestaurantsService } from './restaurants.service';
import { DishesService } from '../dishes/dishes.service';
import { OrdersService } from '../orders/orders.service';

import { FindRestaurantsQuery } from './dto/find-restaurants.query';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';

@Controller('restaurants')
export class RestaurantsController {
  constructor(
    private readonly restaurants: RestaurantsService,
    private readonly dishes: DishesService,
    private readonly orders: OrdersService,
  ) {}

  @Get('open')
  @Header('Cache-Control', 'public, max-age=60')
  findOpen() {
    return this.restaurants.findOpen();
  }

  @Get()
  @Header('Cache-Control', 'public, max-age=60')
  findAll(@Query() query: FindRestaurantsQuery) {
    return this.restaurants.findAll(query);
  }

  @Get(':id/dishes')
  findDishes(
    @Param('id', ParseIntPipe) id: number,
  ) {
    this.restaurants.findOne(id);
    return this.dishes.findByRestaurant(id);
  }

  @Get(':id/orders')
  findOrders(
    @Param('id', ParseIntPipe) id: number,
  ) {
    // Validate parent first
    this.restaurants.findOne(id);

    return this.orders.findByRestaurant(id);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.restaurants.findOne(id);
  }

  @Post()
  @Header('Cache-Control', 'no-store')
  create(
    @Body() dto: CreateRestaurantDto,
    @Headers('x-request-id') requestId?: string,
  ) {
    return this.restaurants.create(dto);
  }
}
