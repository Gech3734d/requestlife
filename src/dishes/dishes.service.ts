import { Inject, Injectable } from '@nestjs/common';

import { Page } from '../common/interfaces/page.interface.js';
import { FindDishesQuery } from './dto/find-dishes.query.js';
import { Dish } from './dish.types.js';
import {
  DishesRepository,
  DISH_REPOSITORY,
} from './dishes.repository.js';
import { DishNotFoundError } from './dish.errors.js';

@Injectable()
export class DishesService {
  constructor(
    @Inject(DISH_REPOSITORY)
    private readonly repo: DishesRepository,
  ) {}

  findAll(query: FindDishesQuery): Page<Dish> {
    let rows = this.repo.all();

    if (query.restaurantId !== undefined) {
      rows = rows.filter(
        (dish) => dish.restaurantId === query.restaurantId,
      );
    }

    if (query.minPrice !== undefined) {
      rows = rows.filter(
        (dish) => dish.priceSantim >= query.minPrice!,
      );
    }

    if (query.maxPrice !== undefined) {
      rows = rows.filter(
        (dish) => dish.priceSantim <= query.maxPrice!,
      );
    }

    const total = rows.length;

    const items = rows.slice(
      query.offset,
      query.offset + query.limit,
    );

    return {
      items,
      total,
      limit: query.limit,
      offset: query.offset,
    };
  }

  findByRestaurant(restaurantId: number): Page<Dish> {
    const rows = this.repo
      .all()
      .filter((dish) => dish.restaurantId === restaurantId);

    return {
      items: rows,
      total: rows.length,
      limit: rows.length || 20,
      offset: 0,
    };
  }

  findOne(id: number): Dish {
    const dish = this.repo.byId(id);

    if (!dish) {
      throw new DishNotFoundError(id);
    }

    return dish;
  }
}
