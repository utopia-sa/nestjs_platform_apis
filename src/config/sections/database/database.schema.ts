import { z } from 'zod';

export const databaseSchema = z.object({
  // App config
  DATABASE_URL: z.string(),
  DATABASE_SCHEMA: z.string(),
  DATABASE_PORT: z.coerce.number(),
});
