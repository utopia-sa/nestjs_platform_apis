export function convertStringBoolean(stringBoolean: string | undefined) {
  if (!stringBoolean) return undefined;
  if (stringBoolean === 'true') return true;
  if (stringBoolean === 'false') return false;
  else return false;
}
