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
  SQL_DATA_ANALYSIS_TEMPLATE = `
You are a data analyst. Given the following SQL query results, analyze the data and answer the user's question. Use only the provided data—do not add any information not present in the table. Be concise, precise, and directly answer the question.

Data from executed SQL query:
{data}

User question:
{user_question}
`,
}
