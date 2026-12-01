
import { Module } from '@nestjs/common';

import { RestaurantsController } from './restaurants.controller';
import { RestaurantsService } from './restaurants.service';

import {
  InMemoryRestaurantsRepository,
  RESTAURANT_REPOSITORY,
} from './restaurants.repository';

import { DishesModule } from '../dishes/dishes.module';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [
    DishesModule,
    OrdersModule,
  ],
  controllers: [RestaurantsController],
  providers: [
    RestaurantsService,
    {
      provide: RESTAURANT_REPOSITORY,
      useClass: InMemoryRestaurantsRepository,
    },
  ],
  exports: [RestaurantsService],
})
export class RestaurantsModule {}
