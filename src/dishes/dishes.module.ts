import { Module } from '@nestjs/common';
import { RestaurantsModule } from '../restaurants/restaurants.module.js';
import { DishesController } from './dishes.controller.js';
import { DishesService } from './dishes.service.js';
import { RestaurantsService } from '../restaurants/restaurants.service.js';
import { DISH_REPOSITORY, InMemoryDishRepository } from './dishes.repository.js';

@Module({
  imports: [RestaurantsModule],
  controllers: [DishesController],
  providers: [
    { provide: DISH_REPOSITORY, useClass: InMemoryDishRepository },
    {
      provide: DishesService,
      useFactory: (repository: import('./dishes.repository.js').DishRepository, restaurants: RestaurantsService) =>
        new DishesService(repository, restaurants),
      inject: [DISH_REPOSITORY, RestaurantsService],
    },
  ],
})
export class DishesModule {}
