import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
} from 'class-validator';

import { AREAS, Area } from '../../restaurants/restaurant.types.js';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customer: string;

  @IsIn(AREAS)
  area: Area;

  @IsInt()
  @Min(1)
  restaurantId: number;

  @IsInt()
  @Min(1)
  totalSantim: number;
}
