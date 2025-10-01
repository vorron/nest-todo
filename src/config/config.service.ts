import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

interface IAppConfig {
  port: number;
  nodeEnv: 'development' | 'production';
  jwtSecret: string;
}

interface IDatabaseConfig {
  dialect: 'sqlite' | 'postgres' | 'mysql';
  storage: string;
  synchronize: boolean;
  autoLoadModels: boolean;
  logging: boolean;
}

@Injectable()
export class ConfigService {
  constructor(private configService: NestConfigService) {}

  get app(): IAppConfig {
    return {
      port: this.configService.get<number>('app.port')!,
      nodeEnv: this.configService.get<'development' | 'production'>('app.nodeEnv')!,
      jwtSecret: this.configService.get<string>('app.jwtSecret')!,
    };
  }

  get database(): IDatabaseConfig {
    return {
      dialect: this.configService.get<'sqlite' | 'postgres' | 'mysql'>('database.dialect')!,
      storage: this.configService.get<string>('database.storage')!,
      synchronize: this.configService.get<boolean>('database.synchronize')!,
      autoLoadModels: this.configService.get<boolean>('database.autoLoadModels')!,
      logging: this.configService.get<boolean>('database.logging')!,
    };
  }
}
