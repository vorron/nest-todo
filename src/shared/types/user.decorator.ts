// decorators/user.decorator.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { JwtUser } from './user.interface';
import { isJwtUser } from './user.interface';

export const User = createParamDecorator(
  <K extends keyof JwtUser | undefined = undefined>(
    data: K,
    ctx: ExecutionContext,
  ): K extends keyof JwtUser ? JwtUser[K] : JwtUser => {
    const request = ctx.switchToHttp().getRequest<Request>();

    if (!request.user) {
      throw new Error(
        'User not found in request. Make sure JwtAuthGuard is applied.',
      );
    }

    if (!isJwtUser(request.user)) {
      throw new Error('Invalid user object structure in request');
    }

    if (data) {
      const value = request.user[data];
      if (value === undefined) {
        throw new Error(`User property '${String(data)}' not found`);
      }
      return value as K extends keyof JwtUser ? JwtUser[K] : JwtUser;
    }

    return request.user as K extends keyof JwtUser ? JwtUser[K] : JwtUser;
  },
);
