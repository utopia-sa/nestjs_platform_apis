import 'reflect-metadata';

export const AI_QUERYABLE_KEY = Symbol('aiQueryable');

export function AIQueryable(): ClassDecorator {
  return (target: object) => {
    Reflect.defineMetadata(AI_QUERYABLE_KEY, true, target);
  };
}
