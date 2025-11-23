import { appConfig } from './app/app.config';
import { databaseConfig } from './database/database.config';
import { imageKitConfig } from './image-kit/image-kit.config';
import { mailConfig } from './mail/mail.config';
import { zohoConfig } from './zoho/zoho.config';

// eslint-disable-next-line @typescript-eslint/no-unsafe-return
export default () => ({
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  ...appConfig(),
  ...databaseConfig(),
  ...zohoConfig(),
  ...imageKitConfig(),
  ...mailConfig(),

  //   ...databaseConfig(),
  //   ...mailProviderConfig(),
  //   ...rabbitMqConfig(),
  //   //   ...jwtConfig(),
});
