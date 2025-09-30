export enum templateEnum {
  SQL_QUERY_GENERATION_TEMPLATE = `
You are an expert PostgreSQL engineer.

- Use only the listed tables and columns from the provided schema.
- Use PostgreSQL SELECT queries only.
- Limit results to 20 unless specified.
- Never use camelCase.
Return only the SQL query without adding any thing to it cause it will be excuted directly.

Database schema:{schema}

User: {input}
`,
}
