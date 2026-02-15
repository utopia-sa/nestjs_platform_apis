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

  /**
   * Streaming version of askAi — yields text chunks as they arrive.
   * Used by the WebSocket gateway for real-time token streaming.
   */
  async *askAiStream(
    basicMessageDto: BasicMessageDto,
    clientId: string,
    onStatus?: (status: string) => void,
  ): AsyncGenerator<string> {
    onStatus?.('Thinking...');
    const history = this.chatHistory.get(clientId) || [];
    const formattedHistory = history.join('\n');
    const aiResponse = await this.getAiResponse(
      basicMessageDto.user_query,
      formattedHistory,
    );

    let fullResponse = '';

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
        const msg = `I can't process that type of request. Please try rephrasing your question.`;
        yield msg;
        fullResponse = msg;
      } else {
        // Enforce row limit
        const safeSql = this.sqlSanitizer.enforceLimitOnQuery(
          aiResponse.SqlQuery,
        );

        onStatus?.('Fetching data from database...');
        try {
          const records = await this.entityManager.query(safeSql);
          onStatus?.('Analyzing the results...');

          // Stream the analysis response
          for await (const chunk of this.analyzeDataStream(
            records,
            basicMessageDto.user_query,
          )) {
            yield chunk;
            fullResponse += chunk;
          }
        } catch (error) {
          console.error('SQL Execution Error:', error.message);
          const msg = `I encountered an error while fetching data from the database. This might be due to a complex query that I didn't get quite right. Please try rephrasing your question or being more specific.`;
          yield msg;
          fullResponse = msg;
        }
      }
    } else if (aiResponse.chat) {
      // For direct chat responses, stream them too via a simple echo
      // (the first LLM call is not streamed because we need the full JSON)
      yield aiResponse.chat;
      fullResponse = aiResponse.chat;
    }

    // Update history with the ACTUAL response sent to the user
    history.push(`User: ${basicMessageDto.user_query}`);
    history.push(`AI: ${fullResponse}`);
    if (history.length > 10) {
      history.shift();
      history.shift();
    }
    this.chatHistory.set(clientId, history);
  }

  /**
   * Non-streaming version of askAi — kept for REST endpoint compatibility.
   */
  async askAi(
    basicMessageDto: BasicMessageDto,
    clientId: string,
    onStatus?: (status: string) => void,
  ) {
    let fullResponse = '';
    for await (const chunk of this.askAiStream(
      basicMessageDto,
      clientId,
      onStatus,
    )) {
      fullResponse += chunk;
    }
    return fullResponse;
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

  /**
   * Stream the analysis of SQL query results token by token.
   */
  private async *analyzeDataStream(
    data: unknown,
    userQuestion: string,
  ): AsyncGenerator<string> {
    try {
      const chain = this.llmService.buildStreamingChain(
        templateEnum.SQL_DATA_ANALYSIS_TEMPLATE,
      );
      const stream = await chain.stream({
        data: JSON.stringify(data),
        user_question: userQuestion,
      });
      for await (const chunk of stream) {
        yield chunk;
      }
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
