export interface IAppConfig {
  appUrl: string;
  frontendAppUrl: string;
  nodeEnv: string;
  port: number;
  jwtSecret: string;
  jwtExpiration: string;
  otpExpiration: number;
  registerExpandation: number;
  resetExpandation: number;
  apiKey: string;
}
