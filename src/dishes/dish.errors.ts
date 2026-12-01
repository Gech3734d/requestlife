export class DishNotFoundError extends Error {
  constructor(id: number) {
    super(`Dish ${id} not found`);
    this.name = 'DishNotFoundError';
  }
}

export class DishRestaurantNotFoundError extends Error {
  constructor(restaurantId: number) {
    super(`Restaurant ${restaurantId} does not exist; a dish must belong to an existing restaurant`);
    this.name = 'DishRestaurantNotFoundError';
  }
}