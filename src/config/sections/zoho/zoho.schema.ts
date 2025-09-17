import { z } from 'zod';

export const zohoSchema = z.object({
  // App config
  ZOHO_CLIENT_ID: z.string(),
  ZOHO_CLIENT_SECRET: z.string(),
  ZOHO_REDIRECT_URI: z.string().url(),
  ZOHO_REFRESH_TOKEN: z.string(),
  ZOHO_ENABLED: z.string().optional().default('false'),
});

// ZOHO_CLIENT_ID=1000.I5N9RGWWVQW0KVVQ3TXK3F64WD7Y9W
// ZOHO_CLIENT_SECRET=9b683c94035b63bd215891e71d8aa6b2c49005bfaa
// ZOHO_REDIRECT_URI=http://localhost:3000/oauth/callback
// ZOHO_REFRESH_TOKEN=1000.b032a3a7879b064dd383ba5d5c48db04.eecddf21abac05455149785abae83fc9
