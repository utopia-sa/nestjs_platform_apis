import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { BasicMessageDto } from './dto/Basic-Message.dto';
import customMessage from './custom-messages';
import { MESSAGES } from './constants/messages.constant';
import { templateEnum } from './constants/templates.constant';
import { LlmService } from './llm.service';
import { SchemaService } from './schema.service';

@Injectable()
export class ChatService {
  constructor(
    @InjectEntityManager() private readonly entityManager: EntityManager,
    private readonly llmService: LlmService,
    private readonly schemaService: SchemaService,
  ) {}

  async askAi(
    basicMessageDto: BasicMessageDto,
    onStatus?: (status: string) => void,
  ) {
    onStatus?.('Thinking... (Generating SQL)');
    const sqlQuery = await this.aiSqlChat(basicMessageDto.user_query);
    onStatus?.('Fetching data from database...');
    const records = await this.entityManager.query(sqlQuery);
    onStatus?.('Analyzing the results...');
    return this.analyzeData(records, basicMessageDto.user_query);
  }

  private async aiSqlChat(userQuery: string): Promise<string> {
    try {
      const schemaDesc = this.schemaService.generateDescription();
      console.log(schemaDesc);
      const chain = this.llmService.buildChain(
        templateEnum.SQL_QUERY_GENERATION_TEMPLATE,
      );
      const response = await chain.invoke({
        schema: schemaDesc,
        input: userQuery,
      });
      const decodedResponse = this.llmService.decodeResponse(response);
      return decodedResponse;
    } catch (e) {
      throw this.exceptionHandling(e);
    }
  }

  private async analyzeData(
    data: unknown,
    userQuestion: string,
  ): Promise<string> {
    try {
      const chain = this.llmService.buildChain(
        templateEnum.SQL_DATA_ANALYSIS_TEMPLATE,
      );
      const response = await chain.invoke({
        data,
        user_question: userQuestion,
      });
      return this.llmService.decodeResponse(response);
    } catch (e: unknown) {
      throw this.exceptionHandling(e);
    }
  }

  private exceptionHandling(e: unknown) {
    return new HttpException(
      customMessage(
        HttpStatus.INTERNAL_SERVER_ERROR,
        `${MESSAGES.EXTERNAL_SERVER_ERROR} + ${String(e)}`,
      ),
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
