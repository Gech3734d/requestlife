
export class OrderNotFoundError extends Error {
  constructor(id: number) {
    super(`Order with ID ${id} was not found`);
    this.name = 'OrderNotFoundError';
  }
}

export class OrderConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderConflictError';
  }
}
