
import { Module } from '@nestjs/common';

import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

import {
  InMemoryOrdersRepository,
  ORDER_REPOSITORY,
} from './orders.repository';

@Module({
  controllers: [OrdersController],
  providers: [
    OrdersService,
    {
      provide: ORDER_REPOSITORY,
      useClass: InMemoryOrdersRepository,
    },
  ],
  exports: [OrdersService],
})
export class OrdersModule {}
