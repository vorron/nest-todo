import { Options } from 'sequelize';
import * as path from 'path';
import { config } from 'dotenv';

// Загрузка переменных окружения из файла .env
config({ path: path.resolve(process.cwd(), '.env') });

export const sequelizeConfig: Options = {
  dialect: 'sqlite',
  storage:
    process.env.DATABASE_STORAGE ||
    path.resolve(__dirname, '..', '..', 'database.sqlite'),
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  // Другие опции SQLite можно передать через dialectOptions
  dialectOptions: {
    // mode: sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE | sqlite3.OPEN_FULLMUTEX,
  },
};
