export const mailConfig = () => ({
  mail: {
    gmailClientId: process.env.GMAIL_CLIENT_ID,
    gmailClientSecret: process.env.GMAIL_CLIENT_SECRET,
    gmailRefreshToken: process.env.GMAIL_REFRESH_TOKEN,
    gmailAuthRedirectUrl: process.env.GMAIL_AUTH_REDIRECT_URL,
    gmailAppEmail: process.env.GMAIL_APP_EMAIL,
  },
});
