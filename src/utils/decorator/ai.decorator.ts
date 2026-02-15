import 'reflect-metadata';

export const AI_QUERYABLE_KEY = Symbol('aiQueryable');
export const AI_EXCLUDE_COLUMNS_KEY = Symbol('aiExcludeColumns');

export interface AIQueryableOptions {
  /** Column property names to exclude from the AI schema description */
  excludeColumns?: string[];
}

export function AIQueryable(options?: AIQueryableOptions): ClassDecorator {
  return (target: object) => {
    Reflect.defineMetadata(AI_QUERYABLE_KEY, true, target);
    if (options?.excludeColumns) {
      Reflect.defineMetadata(
        AI_EXCLUDE_COLUMNS_KEY,
        options.excludeColumns,
        target,
      );
    }
  };
}
