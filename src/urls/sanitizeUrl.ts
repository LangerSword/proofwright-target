export function sanitizeUrlPath(input: string): string {
  return input
    .trim()
    .replace(/[^A-Za-z0-9/_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-/]+|[-/]+$/g, '')
    .toLowerCase();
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
