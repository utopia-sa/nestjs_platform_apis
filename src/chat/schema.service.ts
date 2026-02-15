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
      try {
        const target = entity.target;
        if (
          typeof target !== 'function' ||
          !Reflect.getMetadata(AI_QUERYABLE_KEY, target)
        )
          continue;

        const schema = entity.schema || 'utopia_platform';
        const tableName = schema + '.' + entity.tableName;
        const columns = entity.columns.map((col) => {
          let colDesc = col.databaseName;
          if (
            col.relationMetadata &&
            col.relationMetadata.inverseEntityMetadata
          ) {
            colDesc += ` (FK -> ${col.relationMetadata.inverseEntityMetadata.tableName})`;
          }
          return colDesc;
        });

        const relations = entity.relations
          .map((relation) => {
            if (
              (relation.isManyToOne || relation.isOneToOne) &&
              relation.inverseEntityMetadata
            ) {
              return `Relation: ${relation.propertyName} -> ${relation.inverseEntityMetadata.tableName} (${relation.joinColumns.map((jc) => jc.databaseName).join(', ')})`;
            }
            return null;
          })
          .filter(Boolean);

        schemaLines.push(`Table: ${tableName}`);
        schemaLines.push(`Columns: ${columns.join(', ')}`);
        if (relations.length > 0) {
          schemaLines.push(`Relations: ${relations.join(', ')}`);
        }
        schemaLines.push('---');
      } catch (error) {
        console.error(`Error processing entity ${entity.name}:`, error);
      }
    }
    return schemaLines.join('\n');
  }
}
