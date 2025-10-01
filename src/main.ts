import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ConfigService } from './config/config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  const logger = new Logger('Bootstrap');

  app.setGlobalPrefix('api/v1');

  // CORS
  app.enableCors({
    origin: configService.app.nodeEnv === 'production' ? ['https://yourdomain.com'] : true,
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
  if (configService.app.nodeEnv === 'development') {
    const config = new DocumentBuilder().setTitle('API Documentation').setVersion('1.0').addBearerAuth().build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
  }

  await app.listen(configService.app.port);

  logger.log(`🚀 Application running on port ${configService.app.port}`);
  logger.log(`🌍 Environment: ${configService.app.nodeEnv}`);

  if (configService.app.nodeEnv === 'development') {
    logger.log(`📚 Swagger: http://localhost:${configService.app.port}/api/docs`);
  }
}

void bootstrap();
