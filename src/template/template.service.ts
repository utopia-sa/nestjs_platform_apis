import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as Handlebars from 'handlebars';

@Injectable()
export class TemplateService {
  private templatesCache: Map<string, Handlebars.TemplateDelegate> = new Map();

  async render(
    __dirname: string,
    templateName: string,
    context: Record<string, any>,
  ): Promise<string> {
    // const templateWithDir = 'templates/' + templateName;
    let template = this.templatesCache.get(templateName);
    if (!template) {
      // const templatePath = path.join(__dirname, templateWithDir);
      const templatePath = path.join(__dirname, 'templates', templateName);
      // console.log(templatePath);

      const source = await fs.promises.readFile(templatePath, 'utf8');
      template = Handlebars.compile(source, { strict: true });
      this.templatesCache.set(templateName, template);
    }
    return template(context);
  }
}
