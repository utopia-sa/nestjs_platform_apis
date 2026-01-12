import { EntityManager } from 'typeorm';
/**
 * Recursively soft-deletes an entity and its cascadeSoftDeleteRelations.
 *
 * @param manager EntityManager (usually from your service or request context)
 * @param entity Entity instance to soft-delete.
 * @param alreadyVisited Set for cycle protection (optional, internal)
 */
export async function cascadeSoftDelete(
  manager: EntityManager,
  entity: any,
  alreadyVisited = new Set<any>(),
) {
  if (!entity || typeof entity !== 'object') return;
  if (alreadyVisited.has(entity)) return; // Avoid infinite recursion on cyclic graphs
  alreadyVisited.add(entity);

  const entityClass: any = entity.constructor;
  const relations: string[] = entityClass.cascadeSoftDeleteRelations || [];
  for (const rel of relations) {
    // Check if relation is loaded, otherwise skip
    const relValue = entity[rel];
    if (Array.isArray(relValue)) {
      for (const child of relValue) {
        await cascadeSoftDelete(manager, child, alreadyVisited);
      }
    } else if (relValue) {
      await cascadeSoftDelete(manager, relValue, alreadyVisited);
    }
  }

  await manager.softRemove(entity);
}
