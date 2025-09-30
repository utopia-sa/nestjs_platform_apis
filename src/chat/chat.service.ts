import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';

import { ChatOpenAI } from '@langchain/openai';

import { HttpResponseOutputParser } from 'langchain/output_parsers';

import { PromptTemplate } from '@langchain/core/prompts';

import { BasicMessageDto } from './dto/Basic-Message.dto';
import { MESSAGES } from './constants/messages.constant';
import customMessage from './custom-messages';
import { TEMPLATES } from './constants/templates.constant';
import { openAI } from './constants/open-ai.constant';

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

  async basicChat(basicMessageDto: BasicMessageDto) {
    try {
      const chain = this.loadSingleChain(TEMPLATES.BASIC_CHAT_TEMPLATE);
      const response = await chain.invoke({
        input: basicMessageDto.user_query,
      });
      return this.successResponse(response);
    } catch (e: unknown) {
      this.exceptionHandling(e);
    }
  }
  private loadSingleChain = (template: string) => {
    const prompt = PromptTemplate.fromTemplate(template);

    const model = new ChatOpenAI({
      temperature: +openAI.BASIC_CHAT_OPENAI_TEMPERATURE,
      modelName: openAI.GPT_3_5_TURBO_1106.toString(),
      apiKey: this.configService.app.apiKey,
    });

    const outputParser = new HttpResponseOutputParser();
    return prompt.pipe(model).pipe(outputParser);
  };

  private successResponse = (response: Uint8Array) =>
    customMessage(
      HttpStatus.OK,
      MESSAGES.SUCCESS,
      Object.values(response)
        .map((code) => String.fromCharCode(code))
        .join(''),
    );

  private exceptionHandling = (e: unknown) => {
    // Logger.error(e);
    throw new HttpException(
      customMessage(
        HttpStatus.INTERNAL_SERVER_ERROR,
        MESSAGES.EXTERNAL_SERVER_ERROR,
      ),
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  };
}
