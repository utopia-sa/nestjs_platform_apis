import { z } from 'zod';

export const imageKitSchema = z.object({
  IMAGE_KIT_PUBLIC_KEY: z.string(),
  IMAGE_KIT_PRIVATE_KEY: z.string(),
  IMAGE_KIT_URL_ENDPOINT: z.string().url(),
});
// IMAGE_KIT_PUBLIC_KEY=public_szkMqPT4sb3iW7UY2qBu6vXRZkc=
// IMAGE_KIT_PRIVATE_KEY=private_NvKDh2Jr0vA1sldluvo5VYqocXA=
// IMAGE_KIT_URL_ENDPOINT=https://ik.imagekit.io/utopiallc
