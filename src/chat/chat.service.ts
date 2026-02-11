import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { BasicMessageDto } from './dto/Basic-Message.dto';
import customMessage from './custom-messages';
import { MESSAGES } from './constants/messages.constant';
import { templateEnum } from './constants/templates.constant';
import { LlmService } from './llm.service';
import { SchemaService } from './schema.service';
import { langChainPrompt } from './prompt';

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
    onStatus?.('Thinking...');
    const aiResponse = await this.getAiResponse(basicMessageDto.user_query);

    if (aiResponse.SqlQuery) {
      onStatus?.('Fetching data from database...');
      const records = await this.entityManager.query(aiResponse.SqlQuery);
      onStatus?.('Analyzing the results...');
      return this.analyzeData(records, basicMessageDto.user_query);
    }

    return aiResponse.chat;
  }

  private async getAiResponse(
    userQuery: string,
  ): Promise<{ SqlQuery: string; chat: string }> {
    try {
      const schemaDesc = this.schemaService.generateDescription();
      const chain = this.llmService.buildChain(
        langChainPrompt.template as string,
      );
      const response = await chain.invoke({
        schema: schemaDesc,
        input: userQuery,
      });
      const decodedResponse = this.llmService.decodeResponse(response);
      return JSON.parse(decodedResponse);
    } catch (e) {
      console.error('AI Response Parsing Error:', e);
      return {
        SqlQuery: '',
        chat: 'I encountered an issue while processing your request. Could you please rephrase?',
      };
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
        data: JSON.stringify(data),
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
