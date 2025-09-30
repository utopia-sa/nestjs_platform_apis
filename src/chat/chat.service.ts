import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';

import { ChatOpenAI } from '@langchain/openai';
import { HttpResponseOutputParser } from 'langchain/output_parsers';
import { PromptTemplate } from '@langchain/core/prompts';

import { BasicMessageDto } from './dto/Basic-Message.dto';
import { MESSAGES } from './constants/messages.constant';
import customMessage from './custom-messages';
import { templateEnum } from './constants/templates.constant';
import { openAI } from './constants/open-ai.constant';
import { AI_QUERYABLE_KEY } from '../utils/decorator/ai.decorator';

@Injectable()
export class ChatService {
  constructor(
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
  ) {}

  private generateSchemaDescription(): string {
    const schemaLines: string[] = ['Database schema:'];
    const { entityMetadatas } = this.dataSource;
    // console.log(entityMetadatas[0]);
    for (const entity of entityMetadatas) {
      const target = entity.target as NewableFunction;
      if (!Reflect.getMetadata(AI_QUERYABLE_KEY, target)) continue;
      const tableName = entity.schema + '.' + entity.tableName;

      const columns = entity.columns.map((col) => col.databaseName);
      schemaLines.push(`Table: ${tableName} (${columns.join(', ')})`);
    }

    // schemaLines.push('\nRules:');
    // schemaLines.push('- Only use these tables and columns.');
    // schemaLines.push(
    //   '- Always write table names as utopia_platform.{table}, e.g., utopia_platform.users.',
    // );
    // schemaLines.push('- Use PostgreSQL syntax.');
    // schemaLines.push('- Only SELECT queries.');
    // schemaLines.push('- Always LIMIT 20 unless user specifies otherwise.');
    // schemaLines.push(
    //   '- All table and column names are strictly snake_case, e.g., "institute_id". Never use camelCase (e.g., "instituteId") for anything.',
    // );
    return schemaLines.join('\n');
  }

  /**
   * Main method for AI-powered SQL assistant with explanation
   */
  async aiSqlChat(basicMessageDto: BasicMessageDto) {
    try {
      // 1. Construct schema & user intent prompt for SQL
      const schemaDesc = this.generateSchemaDescription();
      // return schemaDesc;
      const userQuestion = basicMessageDto.user_query;

      const chain = this.loadSingleChain(
        templateEnum.SQL_QUERY_GENERATION_TEMPLATE,
      );
      // console.log(chain);
      const response = await chain.invoke({
        schema: schemaDesc,
        input: userQuestion,
      });
      return this.successResponse(response);
    } catch (e: unknown) {
      return e;
      // this.exceptionHandling(e);
    }
  }

  /**
   * Basic (legacy) AI chat mode, returns LLM output only
   */
  // async basicChat(basicMessageDto: BasicMessageDto) {
  //   try {
  //     const chain = this.buildChain(templateEnum.SQL_QUERY_GENERATION_TEMPLATE);
  //     const response = await chain.invoke({
  //       input: basicMessageDto.user_query,
  //     });
  //     return this.successResponse(response);
  //   } catch (e: unknown) {
  //     this.exceptionHandling(e);
  //   }
  // }

  /**
   * Builds a Chain for LLM calling with provided prompt string.
   */
  private buildChain(prompt: string) {
    const promptTemplate = PromptTemplate.fromTemplate(prompt);
    const model = new ChatOpenAI({
      temperature: +openAI.BASIC_CHAT_OPENAI_TEMPERATURE,
      modelName: openAI.GPT_3_5_TURBO_1106.toString(),
      // apiKey: this.configService.app.apiKey,
    });
    const outputParser = new HttpResponseOutputParser();
    return promptTemplate.pipe(model).pipe(outputParser);
  }

  /**
   * Extracts SQL query from LLM output.
   * NOTE: Adjust regex/rules based on LLM formatting!
   */
  private extractSQLFromResponse(llmOutput: Uint8Array | any): string {
    let response;
    if (llmOutput instanceof Uint8Array) {
      response = Object.values(llmOutput)
        .map((code) => String.fromCharCode(code))
        .join('');
    } else if (typeof llmOutput === 'string') {
      response = llmOutput;
    } else {
      response = String(llmOutput);
    }
    // Try to extract code block if present
    const match = response.match(/```sql\n?([\s\S]+?)```/i);
    if (match) {
      return match[1].trim();
    }
    // Fallback: try to get first line ending with semicolon
    const semicolonIdx = response.indexOf(';');
    return semicolonIdx !== -1
      ? response.substring(0, semicolonIdx + 1)
      : response.trim();
  }

  /**
   * Checks that the SQL is a safe SELECT (no mutations; restrict if needed)
   */
  private isSafeSQL(sql: string): boolean {
    const lowered = sql.trim().toLowerCase();
    return (
      lowered.startsWith('select') &&
      !/drop |update |delete |insert |alter |create /i.test(lowered)
    );
  }

  private successResponse = (response: Uint8Array | string) => {
    return typeof response === 'string'
      ? response
      : Object.values(response)
          .map((code) => String.fromCharCode(code))
          .join('');
  };

  private exceptionHandling = (e: unknown) => {
    throw new HttpException(
      customMessage(
        HttpStatus.INTERNAL_SERVER_ERROR,
        MESSAGES.EXTERNAL_SERVER_ERROR,
      ),
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  };

  private loadSingleChain = (template: string) => {
    const prompt = PromptTemplate.fromTemplate(template);

    const model = new ChatOpenAI({
      temperature: +openAI.BASIC_CHAT_OPENAI_TEMPERATURE,
      modelName: openAI.GPT_3_5_TURBO_1106.toString(),
    });

    const outputParser = new HttpResponseOutputParser();
    return prompt.pipe(model).pipe(outputParser);
  };
}
