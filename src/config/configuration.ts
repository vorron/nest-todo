import { plainToInstance } from 'class-transformer';
import { validateSync, IsNumber, IsEnum, IsString, IsBoolean } from 'class-validator';

export class AppConfig {
  @IsNumber()
  port: number;

  @IsEnum(['development', 'production'])
  nodeEnv: 'development' | 'production';

  @IsString()
  jwtSecret: string;
}

export class DatabaseConfig {
  @IsEnum(['sqlite', 'postgres', 'mysql'])
  dialect: 'sqlite' | 'postgres' | 'mysql' = 'sqlite';

  @IsString()
  storage: string;

  @IsBoolean()
  synchronize: boolean;

  @IsBoolean()
  autoLoadModels: boolean;
  @IsBoolean()
  logging: boolean;
}

// Функция валидации
export function validate(config: Record<string, unknown>) {
  const appConfig = plainToInstance(AppConfig, {
    port: parseInt((config.PORT as string) ?? '3000', 10),
    nodeEnv: config.NODE_ENV === 'production' ? 'production' : 'development',
    jwtSecret: config.JWT_SECRET || 'default-secret',
  });

  const databaseConfig = plainToInstance(DatabaseConfig, {
    dialect: 'sqlite',
    storage: config.DATABASE_STORAGE || './database.sqlite',
    synchronize: config.NODE_ENV !== 'production',
    autoLoadModels: true,
    logging: config.NODE_ENV === 'development',
  });

  const errors = [...validateSync(appConfig), ...validateSync(databaseConfig)];

  if (errors.length > 0) {
    throw new Error(`Config validation failed: ${errors.toString()}`);
  }

  return {
    app: appConfig,
    database: databaseConfig,
  };
}
