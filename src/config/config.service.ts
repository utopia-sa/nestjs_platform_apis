import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { IAppConfig } from './sections/app/app.interface';
import { IDatabaseConfig } from './sections/database/database.interface';
import { IZohoConfig } from './sections/zoho/zoho.interface';

@Injectable()
export class ConfigService {
  constructor(private configService: NestConfigService) {}
  onModuleInit() {
    // console.log('Loaded App Config:', this.app);
    // console.log('Loaded Database Config:', this.database);
  }
  get app(): IAppConfig {
    return this.configService.get<IAppConfig>('app') as IAppConfig;
  }

  get database(): IDatabaseConfig {
    return this.configService.get<IDatabaseConfig>(
      'database',
    ) as IDatabaseConfig;
  }

  get zoho(): IZohoConfig {
    return this.configService.get<IZohoConfig>('zoho') as IZohoConfig;
  }
}
