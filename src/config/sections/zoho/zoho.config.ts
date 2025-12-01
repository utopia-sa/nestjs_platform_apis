export const zohoConfig = () => ({
  zoho: {
    clientId: process.env.ZOHO_CLIENT_ID,
    clientSecret: process.env.ZOHO_CLIENT_SECRET,
    redirectRoute: process.env.ZOHO_REDIRECT_ROUTE,
    refreshToken: process.env.ZOHO_REFRESH_TOKEN,
    enabled: process.env.ZOHO_ENABLED?.toLowerCase() === 'true' || false,
  },
});
