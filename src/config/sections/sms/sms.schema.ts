import { z } from 'zod';

export const smsSchema = z.object({
  // App config
  MSEGAT_USER_NAME: z.string(),
  MSEGAT_API_KEY: z.string(),
  MSEGAT_BASE_URL: z.string(),
  MSEGAT_USER_SENDER: z.string(),
});
