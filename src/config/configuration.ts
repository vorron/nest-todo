import { plainToInstance } from 'class-transformer';
import { validateSync, IsNumber, IsEnum, IsString, IsBoolean } from 'class-validator';

export class AppConfig {
  @IsNumber()
  port: number = parseInt(process.env.PORT ?? '3000', 10);

  @IsEnum(['development', 'production'])
  nodeEnv: 'development' | 'production' = process.env.NODE_ENV === 'production' ? 'production' : 'development';

  @IsString()
  jwtSecret: string = process.env.JWT_SECRET || 'default-secret';
}

export class DatabaseConfig {
  @IsEnum(['sqlite', 'postgres', 'mysql'])
  dialect: 'sqlite' | 'postgres' | 'mysql' = 'sqlite';

  @IsString()
  storage: string = process.env.DATABASE_STORAGE || './database.sqlite';

  @IsBoolean()
  synchronize: boolean = process.env.NODE_ENV !== 'production';

  @IsBoolean()
  autoLoadModels: boolean = true;

  @IsBoolean()
  logging: boolean = process.env.NODE_ENV === 'development';
}

// Валидация
function validateConfig<T extends object>(config: T, classType: new () => T): T {
  const instance = plainToInstance(classType, config);
  const errors = validateSync(instance);

  if (errors.length > 0) {
    const errorMessages = errors.map((error) => Object.values(error.constraints || {}).join(', ')).join('; ');

    throw new Error(`Config validation failed: ${errorMessages}`);
  }

  return instance;
}

export const appConfig = validateConfig(new AppConfig(), AppConfig);
export const databaseConfig = validateConfig(new DatabaseConfig(), DatabaseConfig);
