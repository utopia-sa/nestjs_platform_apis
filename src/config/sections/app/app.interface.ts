export interface IAppConfig {
  appUrl: string;
  nodeEnv: string;
  port: number;
  jwtSecret: string;
  jwtExpiration: string;
  otpExpiration: number;
  registerExpandation: number;
  resetExpandation: number;
  apiKey: string;
}
