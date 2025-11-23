import { z } from 'zod';

export const mailSchema = z.object({
  // App config
  GMAIL_CLIENT_ID: z.string(),
  GMAIL_CLIENT_SECRET: z.string(),
  GMAIL_REFRESH_TOKEN: z.string(),
  GMAIL_AUTH_REDIRECT_URL: z.string().url(),
  GMAIL_APP_EMAIL: z.string().email(),
});
