export function toKebabCase(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

export function toSnakeCase(input: string): string {
  return toKebabCase(input).replace(/-/g, '_');
}

export function toPascalCase(input: string): string {
  const parts = toKebabCase(input).split('-').filter((part) => part.length > 0);
  if (parts.length === 0) return '';
  return parts.map((part) => part[0].toUpperCase() + part.slice(1)).join('');
}

export function caseStyle(input: string): string {
  if (input.includes('-')) return 'kebab';
  if (input.includes('_')) return 'snake';
  if (/^[A-Z]/.test(input)) return 'pascal';
  if (/[A-Z]/.test(input)) return 'camel';
  return 'lower';
}
