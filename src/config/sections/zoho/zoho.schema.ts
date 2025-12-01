import { z } from 'zod';

export const zohoSchema = z.object({
  // App config
  ZOHO_CLIENT_ID: z.string(),
  ZOHO_CLIENT_SECRET: z.string(),
  ZOHO_REDIRECT_ROUTE: z.string(),
  ZOHO_REFRESH_TOKEN: z.string(),
  ZOHO_ENABLED: z.string().optional().default('false'),
});
