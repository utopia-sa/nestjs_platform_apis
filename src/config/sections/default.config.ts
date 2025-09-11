import { appConfig } from './app/app.config';

// eslint-disable-next-line @typescript-eslint/no-unsafe-return
export default () => ({
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  ...appConfig(),
  //   ...databaseConfig(),
  //   ...mailProviderConfig(),
  //   ...rabbitMqConfig(),
  //   //   ...jwtConfig(),
});
