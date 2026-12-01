
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

import {
  RestaurantNotFoundError,
  RestaurantConflictError,
} from '../../restaurants/restaurant.errors';

import {
  DishNotFoundError,
} from '../../dishes/dish.errors';

import {
  OrderNotFoundError,
  OrderConflictError,
} from '../../orders/order.errors';

@Catch()
export class DomainErrorFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error = 'Internal Server Error';

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();

      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null
      ) {
        const body = exceptionResponse as {
          message?: string | string[];
          error?: string;
        };

        message = body.message ?? message;
        error = body.error ?? error;
      }
    } else if (exception instanceof RestaurantNotFoundError) {
      statusCode = HttpStatus.NOT_FOUND;
      message = exception.message;
      error = 'Not Found';
    } else if (exception instanceof RestaurantConflictError) {
      statusCode = HttpStatus.CONFLICT;
      message = exception.message;
      error = 'Conflict';
    } else if (exception instanceof DishNotFoundError) {
      statusCode = HttpStatus.NOT_FOUND;
      message = exception.message;
      error = 'Not Found';
    } else if (exception instanceof OrderNotFoundError) {
      statusCode = HttpStatus.NOT_FOUND;
      message = exception.message;
      error = 'Not Found';
    } else if (exception instanceof OrderConflictError) {
      statusCode = HttpStatus.CONFLICT;
      message = exception.message;
      error = 'Conflict';
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    response.status(statusCode).json({
      statusCode,
      message,
      error,
    });
  }
}
