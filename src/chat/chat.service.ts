import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';

// These are placeholders! Import your own implementations where available.
// import { BasicMessageDto } from './dtos/basic-message.dto'; // adjust path if needed

import { ChatOpenAI } from '@langchain/openai';
import { HttpResponseOutputParser } from 'langchain/output_parsers';
import { BasicMessageDto } from './dto/Basic-Message.dto';
import { langChainPrompt } from './prompet';

// Placeholders for your util/constants
// import customMessage from 'src/utils/responses/customMessage.response';
// import { MESSAGES } from 'src/utils/constants/messages.constants';
// import { openAI } from 'src/utils/constants/openAI.constants';

@Injectable()
export class ChatService {
  constructor(
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
  ) {}

  private generateSchemaDescription(): string {
    const schemaLines: string[] = ['Database schema:'];
    const { entityMetadatas } = this.dataSource;

    for (const entity of entityMetadatas) {
      const target = entity.target as NewableFunction;
      // If a decorator filtering is needed, leave as is or adjust.
      if (!Reflect.getMetadata('AI_QUERYABLE_KEY', target)) continue;
      const tableName = entity.tableName;
      const columns = entity.columns.map((col) => col.databaseName);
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

  async ask(basicMessageDto: BasicMessageDto) {
    try {
      const schemaDescription = this.generateSchemaDescription();

      const model = new ChatOpenAI({
        temperature: +0.7,
        modelName: 'gpt-4o',
        openAIApiKey: this.configService.app.apiKey,
      });

      // const outputParser = new HttpResponseOutputParser();
      const chain = langChainPrompt.pipe(model);

      const response = await chain.invoke({
        schema: schemaDescription,
        input: basicMessageDto.user_query,
      });
      let result: { SqlQuery: string; chat: string };
      try {
        console.log(response);
        result =
          typeof response.content === 'string'
            ? JSON.parse(response.content)
            : response.content;
      } catch (error) {
        throw new HttpException(`Error Parcing ${error}`, HttpStatus.CONFLICT);
      }
      console.log('Tesr');
      // try {
      //   console.log(response);
      // result = JSON.parse(
      // typeof response === 'string' ? response : String(response),
      // );
      // } catch (e: unknown) {
      //   console.log(e);
      //   throw new HttpException(
      //     'AI response could not be parsed as JSON',
      //     HttpStatus.INTERNAL_SERVER_ERROR,
      //   );
      // }
      // const result =
      if (
        !result ||
        typeof result !== 'object' ||
        !('SqlQuery' in result) ||
        !('chat' in result)
      ) {
        throw new HttpException(
          'AI response did not match the expected format',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      if (result.chat) {
        // return customMessage(HttpStatus.OK, MESSAGES.SUCCESS, result.chat);
        return result.chat;
      }

      const nativeSql = this.extractSQL(result.SqlQuery);
      const sqlResult = await this.dataSource.query(nativeSql);

      // Optional: Analyze SQL result with a follow-up prompt to OpenAI as in your previous service
      // return customMessage(HttpStatus.OK, MESSAGES.SUCCESS, sqlResult);
      return sqlResult;
    } catch (e: any) {
      throw new HttpException(
        e.message || 'Unknown Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  extractSQL(text: string): string {
    let match = text.match(/```sql\s*([\s\S]+?)```/i);
    if (match) return match[1].trim();
    text = text.replace(/^sql BEFORE EXCUTE\s*/i, '');
    return text.trim();
  }
  stripCodeFence(input: string): string {
    return input
      .replace(/^```(json)?\s*/i, '') // remove opening ``` or ```json
      .replace(/\s*```$/, '') // remove closing ```
      .trim();
  }
}
