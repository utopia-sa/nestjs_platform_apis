import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';
import { DataSource } from 'typeorm';
import * as allowedEntities from './allowed-entities.json';

@Injectable()
export class ChatService {
  private openai: OpenAI;

  constructor(
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('openai.apiKey'),
    });
  }

  private generateSchemaDescriptionFromFile(): string {
    const schemaLines: string[] = ['Database schema:'];
    const entities = (allowedEntities as any).default || allowedEntities;
    for (const [table, columns] of Object.entries(entities)) {
      const colList = Array.isArray(columns)
        ? columns
        : Object.keys(columns as object);
      schemaLines.push(
        `Table: utopia_platform.${table} (${colList.join(', ')})`,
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
    const schemaDescription = this.generateSchemaDescriptionFromFile();
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: `You are a SQL generator.` },
        { role: 'assistant', content: schemaDescription },
        { role: 'user', content: question },
      ],
    });

    const sqlQuery = completion.choices[0].message.content?.trim();
    console.log('Generated SQL:', sqlQuery);

    try {
      if (!sqlQuery) {
        throw new HttpException('', HttpStatus.CONFLICT);
      }

      const nativeSql = this.extractSQL(sqlQuery);
      console.log('sql BEFORE EXCUTE', `${nativeSql}`);
      const result = await this.dataSource.query(nativeSql);
      return { sql: nativeSql, result };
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
