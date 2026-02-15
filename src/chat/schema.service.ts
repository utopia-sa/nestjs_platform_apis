import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import {
  AI_QUERYABLE_KEY,
  AI_EXCLUDE_COLUMNS_KEY,
} from '../utils/decorator/ai.decorator';

@Injectable()
export class SchemaService {
  constructor(private readonly dataSource: DataSource) {}

  /**
   * Generate a schema description for the AI prompt,
   * respecting @AIQueryable and excludeColumns settings.
   */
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

        const excludedColumns: string[] =
          Reflect.getMetadata(AI_EXCLUDE_COLUMNS_KEY, target) || [];

        const schema = entity.schema || 'utopia_platform';
        const tableName = schema + '.' + entity.tableName;
        const columns = entity.columns
          .filter((col) => !excludedColumns.includes(col.propertyName))
          .map((col) => {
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
          .filter(
            (relation) => !excludedColumns.includes(relation.propertyName),
          )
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

  /**
   * Get the list of fully qualified table names that are marked @AIQueryable.
   * Used by the SQL sanitizer as the whitelist.
   */
  getAllowedTables(): string[] {
    const tables: string[] = [];
    const { entityMetadatas } = this.dataSource;
    for (const entity of entityMetadatas) {
      const target = entity.target;
      if (
        typeof target !== 'function' ||
        !Reflect.getMetadata(AI_QUERYABLE_KEY, target)
      )
        continue;

      const schema = entity.schema || 'utopia_platform';
      tables.push(`${schema}.${entity.tableName}`);
    }
    return tables;
  }
}
