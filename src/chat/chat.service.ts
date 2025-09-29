import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { OpenAI } from 'openai';
import { AI_QUERYABLE_KEY } from '../utils/decorator/ai.decorator';
import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';

@Injectable()
export class ChatService {
  private openai: OpenAI;

  constructor(
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.app.apiKey,
    });
  }

  private generateSchemaDescription(): string {
    const schemaLines: string[] = ['Database schema:'];
    const { entityMetadatas } = this.dataSource;

    for (const entity of entityMetadatas) {
      const target = entity.target as NewableFunction;

      if (!Reflect.getMetadata(AI_QUERYABLE_KEY, target)) continue;

      const tableName = entity.tableName; // usually snake_case and prefixed if needed
      const columns = entity.columns.map((col) => col.databaseName); // .databaseName is snake_case actual db column name
      schemaLines.push(
        `Table: utopia_platform.${tableName} (${columns.join(', ')})`,
      );
    }

    schemaLines.push('\nRules:');
    schemaLines.push('- Only use these tables and columns.');
    schemaLines.push(
      '- Always write table names as utopia_platform.{table}, e.g., utopia_platform.users.',
    );
    schemaLines.push('- Use PostgreSQL syntax.');
    schemaLines.push('- Only SELECT queries.');
    schemaLines.push('- Always LIMIT 20 unless user specifies otherwise.');
    schemaLines.push(
      '- All table and column names are strictly snake_case, e.g., "institute_id". Never use camelCase (e.g., "instituteId") for anything.',
    );
    return schemaLines.join('\n');
  }

  async ask(question: string): Promise<any> {
    const schemaDescription = this.generateSchemaDescription();
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `
You are a SQL generator.
Respond ONLY with a JSON object in this format:
{
  "SqlQuery": "<the SQL query if possible, otherwise empty>",
  "chat": "<if you can't generate SQL, explain here, otherwise empty>"
}
If you can answer with SQL, fill "SqlQuery" and leave "chat" empty.
If not, fill "chat" with a helpful message and leave "SqlQuery" empty.
DO NOT respond with anything else.
Example success: { "SqlQuery": "SELECT * FROM users;", "chat": "" }
Example failure: { "SqlQuery": "", "chat": "I don't have info for this question" }
`,
        },
        { role: 'assistant', content: schemaDescription },
        { role: 'user', content: question },
      ],
    });
    console.log('Without Trim', completion.choices[0].message.content);
    const responseContent = completion.choices[0].message.content;
    let result: { SqlQuery: string; chat: string };
    try {
      result = JSON.parse(responseContent || '');
    } catch (e) {
      throw new Error('AI response could not be parsed as JSON');
    }
    if (
      !result ||
      typeof result !== 'object' ||
      !('SqlQuery' in result) ||
      !('chat' in result)
    ) {
      throw new Error('AI response did not match the expected format');
    }
    if (result.chat) {
      return result.chat;
    }

    const sqlQuery = result.SqlQuery;
    console.log('Generated SQL:', sqlQuery);

    try {
      if (!sqlQuery) {
        throw new HttpException(
          `Can't generate sql query`,
          HttpStatus.CONFLICT,
        );
      }

      const nativeSql = this.extractSQL(sqlQuery);
      console.log('sql BEFORE EXCUTE', `${nativeSql}`);
      const result = await this.dataSource.query(nativeSql);
      const sqlAnalysic = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an expert assistant who answers user questions concisely and clearly based only on the provided SQL result as human been`,
          },
          {
            role: 'user',
            content: [
              `User question: ${question}`,
              `Generated SQL: ${nativeSql}`,
              `SQL Result: ${JSON.stringify(result)}`,
              `Please answer the user's question based strictly on the SQL result above as human been`,
            ].join('\n\n'),
          },
        ],
      });
      // return { sqlAnalysic.choices[0].message.content };
      return { response: sqlAnalysic.choices[0].message.content };
    } catch (error) {
      return { error: error.message, sql: sqlQuery };
    }
  }

  extractSQL(text: string): string {
    // Remove triple backtick blocks
    let match = text.match(/```sql\s*([\s\S]+?)```/i);
    if (match) return match[1].trim();

    // Remove preceding 'sql BEFORE EXCUTE' if present
    text = text.replace(/^sql BEFORE EXCUTE\s*/i, '');

    // Optionally remove any other markdown or comments
    // You can further sanitize here as needed

    return text.trim();
  }
}
