import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { APP_GUARD } from '@nestjs/core';
import * as path from 'path';

import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { TodoModule } from './modules/todo/todo.module';
import { JwtAuthGuard } from './modules/auth/guards/jwt-auth.guard';

import { databaseConfig } from './config/configuration';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: databaseConfig.dialect,
      storage: path.resolve(__dirname, '..', databaseConfig.storage),
      synchronize: databaseConfig.synchronize,
      autoLoadModels: databaseConfig.autoLoadModels,
      logging: databaseConfig.logging,
    }),

    UserModule,
    AuthModule,
    TodoModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
