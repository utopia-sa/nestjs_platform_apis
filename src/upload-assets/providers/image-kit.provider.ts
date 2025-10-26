import { Provider } from '@nestjs/common';
import ImageKit from 'imagekit';

export const IMAGEKIT = 'IMAGEKIT';

export const ImageKitProvider: Provider = {
  provide: IMAGEKIT,
  useFactory: () => {
    return new ImageKit({
      publicKey: 'public_szkMqPT4sb3iW7UY2qBu6vXRZkc=',
      privateKey: 'private_NvKDh2Jr0vA1sldluvo5VYqocXA=',
      urlEndpoint: 'https://ik.imagekit.io/utopiallc',
    });
  },
};
