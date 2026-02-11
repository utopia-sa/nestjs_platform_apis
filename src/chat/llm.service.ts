import { Injectable } from '@nestjs/common';
import { ChatOpenAI } from '@langchain/openai';
import { HttpResponseOutputParser } from 'langchain/output_parsers';
import { PromptTemplate } from '@langchain/core/prompts';
import { openAI } from '../chat/constants/open-ai.constant';

@Injectable()
export class LlmService {
  private getModel() {
    return new ChatOpenAI({
      temperature: +openAI.BASIC_CHAT_OPENAI_TEMPERATURE,
      modelName: openAI.GPT_3_5_TURBO_1106.toString(),
    });
  }

  buildChain(template: string) {
    const prompt = PromptTemplate.fromTemplate(template);
    const model = this.getModel();
    const outputParser = new HttpResponseOutputParser();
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
