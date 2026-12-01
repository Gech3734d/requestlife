
import { Order } from './order.types.js';
import { ORDER_SEED } from './orders.seed.js';

export const ORDER_REPOSITORY = 'ORDER_REPOSITORY';

export interface OrdersRepository {
  all(): Order[];
  byId(id: number): Order | undefined;
  save(order: Order): Order;
  delete(id: number): void;
}

export class InMemoryOrdersRepository
  implements OrdersRepository
{
  private readonly orders = new Map<number, Order>();

  constructor() {
    for (const order of ORDER_SEED) {
      this.orders.set(order.id, { ...order });
    }
  }

  all(): Order[] {
    return Array.from(this.orders.values());
  }

  byId(id: number): Order | undefined {
    return this.orders.get(id);
  }

  save(order: Order): Order {
    this.orders.set(order.id, order);
    return order;
  }

  delete(id: number): void {
    this.orders.delete(id);
  }
}
