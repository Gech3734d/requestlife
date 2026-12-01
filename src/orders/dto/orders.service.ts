
import { Inject, Injectable } from '@nestjs/common';

import { Page } from '../common/interfaces/page.interface';
import { FindOrdersQuery } from './dto/find-orders.query';
import { CreateOrderDto } from './dto/create-order.dto';

import {
  Order,
  OrderStatus,
} from './order.types';

import {
  OrdersRepository,
  ORDER_REPOSITORY,
} from './orders.repository';

import {
  OrderNotFoundError,
  OrderConflictError,
} from './order.errors';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly repo: OrdersRepository,
  ) {}

  findAll(query: FindOrdersQuery): Page<Order> {
    let rows = this.repo.all();

    // Filter
    if (query.status) {
      rows = rows.filter(
        (order) => order.status === query.status,
      );
    }

    if (query.area) {
      rows = rows.filter(
        (order) => order.area === query.area,
      );
    }

    // Sort
    rows = [...rows].sort((a, b) =>
      a[query.sort].localeCompare(b[query.sort]),
    );

    // Pagination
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

  findPending(): Page<Order> {
    const items = this.repo
      .all()
      .filter((order) => order.status === 'PENDING');

    return {
      items,
      total: items.length,
      limit: items.length || 20,
      offset: 0,
    };
  }

  findOne(id: number): Order {
    const order = this.repo.byId(id);

    if (!order) {
      throw new OrderNotFoundError(id);
    }

    return order;
  }

  findByRestaurant(restaurantId: number): Page<Order> {
    const items = this.repo
      .all()
      .filter(
        (order) => order.restaurantId === restaurantId,
      );

    return {
      items,
      total: items.length,
      limit: items.length || 20,
      offset: 0,
    };
  }

  create(dto: CreateOrderDto): Order {
    const id =
      Math.max(0, ...this.repo.all().map((o) => o.id)) + 1;

    const order: Order = {
      id,
      customer: dto.customer.trim(),
      area: dto.area,
      status: 'PENDING',
      restaurantId: dto.restaurantId,
      totalSantim: dto.totalSantim,
    };

    return this.repo.save(order);
  }

  updateStatus(
    id: number,
    status: OrderStatus,
  ): Order {
    const order = this.findOne(id);

    if (
      order.status === 'DELIVERED' ||
      order.status === 'CANCELLED'
    ) {
      throw new OrderConflictError(
        `Cannot update an order with status ${order.status}`,
      );
    }

    const updatedOrder: Order = {
      ...order,
      status,
    };

    return this.repo.save(updatedOrder);
  }

  cancel(id: number): void {
    const order = this.findOne(id);

    if (order.status !== 'PENDING') {
      throw new OrderConflictError(
        'Only pending orders can be cancelled',
      );
    }

    this.repo.delete(id);
  }
}
