import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { IAppConfig } from './sections/app/app.interface';
import { IDatabaseConfig } from './sections/database/database.interface';

@Injectable()
export class ConfigService {
  constructor(private configService: NestConfigService) {}

  get app(): IAppConfig {
    return this.configService.get<IAppConfig>('app') as IAppConfig;
  }

  get database(): IDatabaseConfig {
    return this.configService.get<IDatabaseConfig>(
      'database',
    ) as IDatabaseConfig;
  }
}
