export const imageKitConfig = () => ({
  imageKit: {
    publicKey: process.env.IMAGE_KIT_PUBLIC_KEY,
    privateKey: process.env.IMAGE_KIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGE_KIT_URL_ENDPOINT,
  },
});

// IMAGE_KIT_PUBLIC_KEY='public_szkMqPT4sb3iW7UY2qBu6vXRZkc='
// IMAGE_KIT_PRIVATE_KEY='private_NvKDh2Jr0vA1sldluvo5VYqocXA='
// IMAGE_KIT_URL_ENDPOINT='https://ik.imagekit.io/utopiallc'
