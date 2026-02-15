import { Injectable } from '@nestjs/common';
import { ChatOpenAI } from '@langchain/openai';
import { HttpResponseOutputParser } from 'langchain/output_parsers';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { PromptTemplate } from '@langchain/core/prompts';
import { openAI } from '../chat/constants/open-ai.constant';

@Injectable()
export class LlmService {
  private getModel(streaming = false) {
    return new ChatOpenAI({
      temperature: +openAI.BASIC_CHAT_OPENAI_TEMPERATURE,
      modelName: openAI.GPT_5.toString(),
      streaming,
    });
  }

  buildChain(template: string) {
    const prompt = PromptTemplate.fromTemplate(template);
    const model = this.getModel();
    const outputParser = new HttpResponseOutputParser();
    return prompt.pipe(model).pipe(outputParser);
  }

  /**
   * Build a chain that supports streaming via .stream().
   * Uses StringOutputParser which yields string chunks.
   */
  buildStreamingChain(template: string) {
    const prompt = PromptTemplate.fromTemplate(template);
    const model = this.getModel(true);
    const outputParser = new StringOutputParser();
    return prompt.pipe(model).pipe(outputParser);
  }

  decodeResponse(response: Uint8Array | string): string {
    if (typeof response === 'string') {
      return response;
    }
    if (response instanceof Uint8Array) {
      return new TextDecoder().decode(response);
    }
    // Fallback for other potential types if any
    return String(response);
  }
}
