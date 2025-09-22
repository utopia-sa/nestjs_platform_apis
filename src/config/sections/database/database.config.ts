export const databaseConfig = () => ({
  database: {
    databaseUrl: process.env.DATABASE_URL,
    databaseSchema: process.env.DATABASE_SCHEMA,
    databasePort: parseInt(process.env.DATABASE_PORT || '3000', 10),
  },
});
