import { DatabaseConfig } from '../shared/database/database-config.interface';

export interface AppConfig {
  port: number;
  nodeEnv: 'production' | 'development';
  jwtSecret: string;
  database: DatabaseConfig;
}

export default (): AppConfig => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  nodeEnv: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',

  database: {
    dialect: 'sqlite',
    storage: process.env.DATABASE_STORAGE || './database.sqlite',
    synchronize: process.env.NODE_ENV !== 'production',
    autoLoadModels: true,
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
  },
});


import { z } from 'zod';

// Схема валидации
const configSchema = z.object({
  port: z.coerce.number().min(1).max(65535).default(3000),
  nodeEnv: z.enum(['development', 'production', 'test']).default('development'),
  jwtSecret: z.string().min(32).default('your-secret-key-change-in-production'),
  database: z.object({
    dialect: z.enum(['sqlite', 'postgres', 'mysql']).default('sqlite'),
    storage: z.string().optional(),
    host: z.string().optional(),
    port: z.coerce.number().optional(),
    username: z.string().optional(),
    password: z.string().optional(),
    database: z.string().optional(),
    synchronize: z.boolean().default(false),
    autoLoadModels: z.boolean().default(true),
    logging: z.union([z.boolean(), z.function()]).default(false),
  }),
});

// Тип для использования в приложении
export type AppConfig = z.infer<typeof configSchema>;

// Фабрика конфига с валидацией
export default (): AppConfig => {
  const result = configSchema.safeParse({
    port: process.env.PORT,
    nodeEnv: process.env.NODE_ENV,
    jwtSecret: process.env.JWT_SECRET,
    database: {
      dialect: process.env.DATABASE_TYPE,
      storage: process.env.DATABASE_STORAGE,
      host: process.env.DATABASE_HOST,
      port: process.env.DATABASE_PORT,
      username: process.env.DATABASE_USERNAME,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      synchronize: process.env.DATABASE_SYNCHRONIZE,
      autoLoadModels: process.env.DATABASE_AUTO_LOAD_MODELS,
      logging: process.env.DATABASE_LOGGING,
    },
  });

  if (!result.success) {
    console.error('❌ Invalid configuration:', result.error.format());
    throw new Error('Configuration validation failed');
  }

  return result.data;
};
