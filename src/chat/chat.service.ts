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
import { SqlSanitizer } from './sql-sanitizer';

@Injectable()
export class ChatService {
  private chatHistory = new Map<string, string[]>();
  private allowedTables: string[] = [];

  constructor(
    @InjectEntityManager() private readonly entityManager: EntityManager,
    private readonly llmService: LlmService,
    private readonly schemaService: SchemaService,
    private readonly sqlSanitizer: SqlSanitizer,
  ) {
    // Cache the allowed tables list on startup
    setTimeout(() => {
      this.allowedTables = this.schemaService.getAllowedTables();
    }, 0);
  }

  async askAi(
    basicMessageDto: BasicMessageDto,
    clientId: string,
    onStatus?: (status: string) => void,
  ) {
    onStatus?.('Thinking...');
    const history = this.chatHistory.get(clientId) || [];
    const formattedHistory = history.join('\n');
    const aiResponse = await this.getAiResponse(
      basicMessageDto.user_query,
      formattedHistory,
    );

    let finalResponse: string;

    if (aiResponse.SqlQuery) {
      // Validate the AI-generated SQL before execution
      const validation = this.sqlSanitizer.validateQuery(
        aiResponse.SqlQuery,
        this.allowedTables,
      );

      if (!validation.valid) {
        console.warn(
          `SQL blocked by sanitizer: ${validation.reason} | Query: ${aiResponse.SqlQuery}`,
        );
        finalResponse = `I can't process that type of request. Please try rephrasing your question.`;
      } else {
        // Enforce row limit
        const safeSql = this.sqlSanitizer.enforceLimitOnQuery(
          aiResponse.SqlQuery,
        );

        onStatus?.('Fetching data from database...');
        try {
          const records = await this.entityManager.query(safeSql);
          onStatus?.('Analyzing the results...');
          finalResponse = await this.analyzeData(
            records,
            basicMessageDto.user_query,
          );
        } catch (error) {
          console.error('SQL Execution Error:', error.message);
          finalResponse = `I encountered an error while fetching data from the database. This might be due to a complex query that I didn't get quite right. Please try rephrasing your question or being more specific.`;
        }
      }
    } else {
      finalResponse = aiResponse.chat;
    }

    // Update history with the ACTUAL response sent to the user
    history.push(`User: ${basicMessageDto.user_query}`);
    history.push(`AI: ${finalResponse}`);
    if (history.length > 10) {
      history.shift(); // Remove oldest User
      history.shift(); // Remove oldest AI
    }
    this.chatHistory.set(clientId, history);

    return finalResponse;
  }

  private async getAiResponse(
    userQuery: string,
    history: string,
  ): Promise<{ SqlQuery: string; chat: string }> {
    try {
      const schemaDesc = this.schemaService.generateDescription();
      const chain = this.llmService.buildChain(
        langChainPrompt.template as string,
      );
      const response = await chain.invoke({
        schema: schemaDesc,
        input: userQuery,
        history: history,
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
