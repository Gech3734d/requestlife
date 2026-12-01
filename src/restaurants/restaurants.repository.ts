import { Restaurant } from './restaurant.types.js';
import { RESTAURANT_SEED } from './restaurants.seed.js';

export const RESTAURANT_REPOSITORY =
  'RESTAURANT_REPOSITORY';

export interface RestaurantsRepository {
  all(): Restaurant[];
  byId(id: number): Restaurant | undefined;
  save(restaurant: Restaurant): Restaurant;
}

export class InMemoryRestaurantsRepository
  implements RestaurantsRepository
{
  private readonly restaurants = new Map<number, Restaurant>();

  constructor() {
    for (const restaurant of RESTAURANT_SEED) {
      this.restaurants.set(restaurant.id, { ...restaurant });
    }
  }

  all(): Restaurant[] {
    return Array.from(this.restaurants.values());
  }

  byId(id: number): Restaurant | undefined {
    return this.restaurants.get(id);
  }

  save(restaurant: Restaurant): Restaurant {
    this.restaurants.set(restaurant.id, restaurant);
    return restaurant;
  }
}
