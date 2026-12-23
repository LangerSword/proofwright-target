export function sanitizeUrlPath(input: string): string {
  let out = input
    .trim()
    .replace(/[^A-Za-z0-9/_-]+/g, '-')
    .replace(/-+/g, '-');
  while (out.length > 0 && (out.startsWith('-') || out.startsWith('/'))) out = out.slice(1);
  while (out.length > 0 && (out.endsWith('-') || out.endsWith('/'))) out = out.slice(0, -1);
  return out.toLowerCase();
}

export function isSafeUrlPath(value: string): boolean {
  return value.length > 0 && /^[a-z0-9/_-]+$/.test(value) && !value.includes('..');
}

export function urlSlugPart(input: string): string {
  return sanitizeUrlPath(input).replace(/\//g, '-');
}

export function hasUnsafePathSegment(value: string): boolean {
  return value.split('/').some((part) => part === '..' || part === '.');
}
