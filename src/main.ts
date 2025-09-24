import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  // Базовые настройки
  app.setGlobalPrefix('api/v1');

  // CORS - только если нужно
  if (config.get('nodeEnv') === 'development') {
    app.enableCors();
  }

  // Валидация
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Swagger - только для разработки
  if (config.get('nodeEnv') === 'development') {
    const options = new DocumentBuilder()
      .setTitle('API Documentation')
      .setVersion('1.0')
      .build();
    const document = SwaggerModule.createDocument(app, options);
    SwaggerModule.setup('api/docs', app, document);
  }

  const port = config.get('port');
  await app.listen(port);

  logger.log(`🚀 Server running on http://localhost:${port}`);
  logger.log(`📚 Swagger: http://localhost:${port}/api/docs`);
}
void bootstrap();
///////////////////////////////////

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();

//////////////////////////////////////

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  // Создаем экземпляр приложения
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose'], // Можно настроить логирование
    bufferLogs: true, // Буферизуем логи до момента готовности логгера (полезно для внешних логгеров)
  });

  // Получаем экземпляр ConfigService для доступа к переменным окружения
  const configService = app.get(ConfigService);

  // Создаем логгер для красивого и контекстного вывода
  const logger = new Logger('Bootstrap');

  // Настраиваем глобальный префикс для всех API-роутов (например, /api/v1)
  app.setGlobalPrefix('api/v1');

  // Настройка CORS для защиты и доступа
  app.enableCors({
    origin: configService.get('CORS_ORIGIN') || 'http://localhost:3000', // Разрешенные домены
    credentials: true, // Разрешить передачу кук и заголовков авторизации
    // methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS', // (Опционально) Явно указать методы
  });

  // Глобальная валидация DTO (как у вас и было - отлично!)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Автоматически удаляет поля, не описанные в DTO
      forbidNonWhitelisted: true, // Выбрасывает ошибку, если есть лишние поля (на строгом этапе)
      transform: true, // Автоматически преобразует типы (например, строку в число из query параметра)
      transformOptions: {
        enableImplicitConversion: true, // Разрешает неявное преобразование типов
      },
    }),
  );

  // Настройка Swagger (OpenAPI) для документации API
  const swaggerConfig = new DocumentBuilder()
    .setTitle('My NestJS API')
    .setDescription('API description for my NestJS application')
    .setVersion('1.0')
    .addBearerAuth() // Добавляем поддержку JWT-токенов в Swagger
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, swaggerDocument, {
    swaggerOptions: {
      persistAuthorization: true, // Сохранять авторизацию между перезагрузками страницы
    },
  });

  // Получаем порт из переменных окружения
  const port = configService.get<number>('PORT') || 3000;

  // Запускаем приложение
  await app.listen(port);

  // Логируем информацию о запуске
  logger.log(`Application is running on: http://localhost:${port}`);
  logger.log(
    `Swagger documentation is available on: http://localhost:${port}/api/docs`,
  );
}
void bootstrap();
