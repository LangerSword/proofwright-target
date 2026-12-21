export function parsePathParts(path: string): string[] {
  return path
    .replace(/\\/g, '/')
    .split('/')
    .filter((part) => part.length > 0 && part !== '.');
}

export function pathBasename(path: string): string {
  const parts = parsePathParts(path);
  return parts.length === 0 ? '' : parts[parts.length - 1];
}

export function pathDepth(path: string): number {
  return parsePathParts(path).length;
}

export function isAbsolutePath(path: string): boolean {
  return path.startsWith('/') || /^[A-Za-z]:[\\/]/.test(path);
}
