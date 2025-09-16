import { appConfig } from './app/app.config';
import { databaseConfig } from './database/database.config';
import { zohoConfig } from './zoho/zoho.config';

// eslint-disable-next-line @typescript-eslint/no-unsafe-return
export default () => ({
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  ...appConfig(),
  ...databaseConfig(),
  ...zohoConfig(),
  //   ...databaseConfig(),
  //   ...mailProviderConfig(),
  //   ...rabbitMqConfig(),
  //   //   ...jwtConfig(),
});
