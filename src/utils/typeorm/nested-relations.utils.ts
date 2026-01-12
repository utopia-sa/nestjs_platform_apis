import { EntityManager } from 'typeorm';

export function buildCascadeRelationsObjectFromManager(
  manager: EntityManager,
  entityClass: Function,
  maxDepth = 6,
): any {
  if (maxDepth <= 0 || !(entityClass as any)?.cascadeSoftDeleteRelations)
    return true;

  // const meta = manager.dataSource.getMetadata(entityClass); // <<<<<<<<<<
  const meta = manager.connection.getMetadata(entityClass);
  const rels = (entityClass as any).cascadeSoftDeleteRelations as string[];
  const result: any = {};

  for (const relName of rels) {
    const relMeta = meta.relations.find((r) => r.propertyName === relName);
    if (relMeta && (relMeta.type as any)?.cascadeSoftDeleteRelations) {
      result[relName] = buildCascadeRelationsObjectFromManager(
        manager,
        relMeta.type as Function,
        maxDepth - 1,
      );
    } else {
      result[relName] = true;
    }
  }
  return result;
}
