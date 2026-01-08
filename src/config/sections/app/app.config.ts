export const appConfig = () => ({
  app: {
    appUrl: process.env.APP_URL,
    frontendAppUrl: process.env.FRONTEND_APP_URL,
    nodeEnv: process.env.NODE_ENV,
    port: parseInt(process.env.PORT || '3000', 10),
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiration: parseExpiration(process.env.JWT_EXPIRATION_TIME || '3600s'),

    otpExpiration: process.env.OTP_EXPIRATION,
    registerExpandation: process.env.REGISTER_EXPANDATION,
    resetExpandation: process.env.RESET_EXPIRATION,

    apiKey: process.env.OPENAI_API_KEY,
  },
});

function parseExpiration(exp: string): number {
  if (!exp) return 3600; // fallback to 1 hour
  const match = /^(\d+)([smhd])$/.exec(exp);
  if (!match) return parseInt(exp, 10);
  const value = parseInt(match[1], 10);
  const unit = match[2];
  switch (unit) {
    case 's':
      return value;
    case 'm':
      return value * 60;
    case 'h':
      console.log(`i'm here ${value * 3600}`);
      return value * 3600;
    case 'd':
      return value * 86400;
    default:
      return value;
  }
}
