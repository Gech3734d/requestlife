export class RestaurantNotFoundError extends Error {
  constructor(id: number) {
    super(`Restaurant ${id} not found`);
    this.name = 'RestaurantNotFoundError';
  }
}

export class RestaurantConflictError extends Error {
  constructor(name: string) {
    super(`A restaurant named "${name}" already exists`);
    this.name = 'RestaurantConflictError';
  }
}