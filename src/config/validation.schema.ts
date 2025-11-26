import { z } from 'zod';
import { appSchema } from './sections/app/app.schema';
import { databaseSchema } from './sections/database/database.schema';
import { zohoSchema } from './sections/zoho/zoho.schema';
import { imageKitSchema } from './sections/image-kit/image-kit.schema';
import { mailSchema } from './sections/mail/mail.schema';
import { smsSchema } from './sections/sms/sms.schema';
// import { appSchema } from './sections/app/app.schema';
// import { databaseSchema } from './sections/database/database.schema';
// import { mailProviderSchema } from './sections/mail-providors/mail-provider.schema';
// import { rabbitMqSchema } from './sections/rabbit-mq/rabbit-mq.schema';

export const envSchema = z.object({
  ...appSchema.shape,
  ...databaseSchema.shape,
  ...zohoSchema.shape,
  ...imageKitSchema.shape,
  ...mailSchema.shape,
  ...smsSchema.shape,
});
