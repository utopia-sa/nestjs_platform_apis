export const zohoConfig = () => ({
  zoho: {
    clientId: process.env.ZOHO_CLIENT_ID,
    clientSecret: process.env.ZOHO_CLIENT_SECRET,
    redirectUri: process.env.ZOHO_REDIRECT_URI,
    refreshToken: process.env.ZOHO_REFRESH_TOKEN,
  },
});
