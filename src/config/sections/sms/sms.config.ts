export const smsConfig = () => ({
  sms: {
    msegatUserName: process.env.MSEGAT_USER_NAME,
    msegatApiKey: process.env.MSEGAT_API_KEY,
    msegatBaseUrl: process.env.MSEGAT_BASE_URL,
    msegatUserSender: process.env.MSEGAT_USER_SENDER,
  },
});
