export const databaseConfig = () => ({
  database: {
    databaseUrl: process.env.DATABASE_URL,
    databasePort: parseInt(process.env.DATABASE_PORT || '3000', 10),
  },
});
