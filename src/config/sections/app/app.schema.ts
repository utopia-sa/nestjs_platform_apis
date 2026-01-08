import { z } from 'zod';
import { NodeEnvEnum } from './node-env.enum';

export const appSchema = z.object({
  // App config
  APP_URL: z.string().url(),
  FRONTEND_APP_URL: z.string().url(),
  NODE_ENV: z.enum(Object.values(NodeEnvEnum) as [string, ...string[]]),
  PORT: z.coerce.number().default(3000),
  JWT_SECRET: z.string().min(1, 'JWT_SECRET is required'),
  JWT_EXPIRATION_TIME: z
    .string()
    .default('3600s')
    .refine((val) => /^\d+[smhd]$/.test(val), {
      message:
        'JWT_EXPIRATION_TIME must be a string ending with s, m, h, or d (e.g., 3600s, 60m, 24h, 7d)',
    }),

  OTP_EXPIRATION: z.coerce.number().default(15),
  REGISTER_EXPANDATION: z.coerce.number().default(15),
  RESET_EXPIRATION: z.coerce.number().default(15),
  OPENAI_API_KEY: z.string(),
});

// z.coerce.number()
