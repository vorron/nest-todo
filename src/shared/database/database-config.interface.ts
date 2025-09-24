export interface DatabaseConfig {
  dialect: 'sqlite' | 'mysql' | 'postgres' | 'mariadb' | 'mssql';
  storage: string;
  synchronize: boolean;
  autoLoadModels: boolean;
  logging: boolean | ((sql: string, timing?: number) => void);
}
