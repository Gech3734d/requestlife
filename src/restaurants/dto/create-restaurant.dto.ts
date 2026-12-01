
import {
  IsString,
  IsIn,
  Length,
  IsBoolean,
  IsOptional,
} from 'class-validator';

import { AREAS } from '../restaurant.types.js';
import type { Area } from '../restaurant.types.js';

export class CreateRestaurantDto {
  @IsString()
  @Length(2, 80)
  name!: string;

  @IsIn(AREAS)
  area!: Area;

  @IsBoolean()
  @IsOptional()
  isOpen?: boolean;
}