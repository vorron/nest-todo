import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { APP_GUARD } from '@nestjs/core';

import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { TodoModule } from './modules/todo/todo.module';
import { JwtAuthGuard } from './modules/auth/guards/jwt-auth.guard';
import { ConfigService } from './config/config.service';
import { ConfigModule } from './config/config.module'; // Импортируйте ваш кастомный модуль

@Module({
  imports: [
    ConfigModule,

    // Асинхронная настройка Sequelize
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        dialect: configService.database.dialect,
        storage: configService.database.storage,
        synchronize: configService.database.synchronize,
        autoLoadModels: configService.database.autoLoadModels,
        logging: configService.database.logging,
      }),
      inject: [ConfigService],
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
