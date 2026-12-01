import { Inject, Injectable } from '@nestjs/common';

import { Page } from '../common/interfaces/page.interface.js';
import { FindRestaurantsQuery } from './dto/find-restaurants.query.js';
import { CreateRestaurantDto } from './dto/create-restaurant.dto.js';
import {
  Restaurant,
  Area,
} from './restaurant.types.js';
import {
  RestaurantsRepository,
  RESTAURANT_REPOSITORY,
} from './restaurants.repository.js';
import {
  RestaurantNotFoundError,
  RestaurantConflictError,
} from './restaurant.errors.js';

@Injectable()
export class RestaurantsService {
  constructor(
    @Inject(RESTAURANT_REPOSITORY)
    private readonly repo: RestaurantsRepository,
  ) {}

  findAll(
    query: FindRestaurantsQuery,
  ): Page<Restaurant> {
    let rows = this.repo.all();

    // 1. Filter
    if (query.area) {
      rows = rows.filter(
        (r) => r.area === query.area,
      );
    }

    if (query.isOpen !== undefined) {
      rows = rows.filter(
        (r) => r.isOpen === query.isOpen,
      );
    }

    // 2. Sort
    rows = [...rows].sort((a, b) =>
      a[query.sort].localeCompare(b[query.sort]),
    );

    // 3. Pagination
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

  findOpen(): Page<Restaurant> {
    const items = this.repo
      .all()
      .filter((restaurant) => restaurant.isOpen);

    return {
      items,
      total: items.length,
      limit: items.length || 20,
      offset: 0,
    };
  }

  findOne(id: number): Restaurant {
    const restaurant = this.repo.byId(id);

    if (!restaurant) {
      throw new RestaurantNotFoundError(id);
    }

    return restaurant;
  }

  findByArea(area: Area): Restaurant[] {
    return this.repo
      .all()
      .filter((restaurant) => restaurant.area === area);
  }

  create(dto: CreateRestaurantDto): Restaurant {
    const name = dto.name.trim();

    const duplicate = this.repo.all().some(
      (restaurant) =>
        restaurant.name.toLowerCase() === name.toLowerCase(),
    );

    if (duplicate) {
      throw new RestaurantConflictError(name);
    }

    const restaurant: Restaurant = {
      id: Math.max(
        0,
        ...this.repo.all().map((r) => r.id),
      ) + 1,
      name,
      area: dto.area,
      isOpen: dto.isOpen ?? true,
    };

    return this.repo.save(restaurant);
  }
}
