import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { appConfig } from './config/configuration';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = new Logger('Bootstrap');

  app.setGlobalPrefix('api/v1');

  // CORS
  app.enableCors({
    origin: appConfig.nodeEnv === 'production' ? ['https://yourdomain.com'] : true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger - только для разработки
  if (appConfig.nodeEnv === 'development') {
    const config = new DocumentBuilder().setTitle('API Documentation').setVersion('1.0').addBearerAuth().build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
  }

  await app.listen(appConfig.port);

  logger.log(`🚀 Application running on port ${JSON.stringify(appConfig)}`);
  logger.log(`🚀 Application running on port ${appConfig.port}`);
  logger.log(`🌍 Environment: ${appConfig.nodeEnv}`);

  if (appConfig.nodeEnv === 'development') {
    logger.log(`📚 Swagger: http://localhost:${appConfig.port}/api/docs`);
  }
}

void bootstrap();
