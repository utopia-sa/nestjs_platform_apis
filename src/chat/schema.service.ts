import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { AI_QUERYABLE_KEY } from '../utils/decorator/ai.decorator';

@Injectable()
export class SchemaService {
  constructor(private readonly dataSource: DataSource) {}

  generateDescription(): string {
    const schemaLines: string[] = ['Database schema:'];
    const { entityMetadatas } = this.dataSource;
    for (const entity of entityMetadatas) {
      const target = entity.target;
      if (
        typeof target !== 'function' ||
        !Reflect.getMetadata(AI_QUERYABLE_KEY, target)
      )
        continue;
      const tableName = entity.schema + '.' + entity.tableName;
      const columns = entity.columns.map((col) => col.databaseName);
      schemaLines.push(`Table: ${tableName} (${columns.join(', ')})`);
    }
    return schemaLines.join('\n');
  }
}
