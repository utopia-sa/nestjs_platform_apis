import { appConfig } from './app/app.config';
import { databaseConfig } from './database/database.config';

// eslint-disable-next-line @typescript-eslint/no-unsafe-return
export default () => ({
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  ...appConfig(),
  ...databaseConfig(),
  //   ...databaseConfig(),
  //   ...mailProviderConfig(),
  //   ...rabbitMqConfig(),
  //   //   ...jwtConfig(),
});
