// Decorator to mark cascade soft-delete relations
export function CascadeSoftDelete(...relations: string[]) {
  return (target: any) => {
    target.cascadeSoftDeleteRelations = relations;
  };
}
