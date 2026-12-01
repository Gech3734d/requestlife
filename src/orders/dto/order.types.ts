import type{ Area } from '../restaurants/restaurant.types.js';

export const ORDER_STATUSES = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'READY',
  'DELIVERED',
  'CANCELLED',
] as const;

export type OrderStatus =
  (typeof ORDER_STATUSES)[number];

export interface Order {
  readonly id: number;
  customer: string;
  area: Area;
  status: OrderStatus;
  restaurantId: number;
  totalSantim: number;
}
