export function baseName(path: string): string {
  let normalized = path.split('\\').join('/');
  while (normalized.endsWith('/')) normalized = normalized.slice(0, -1);
  const index = normalized.lastIndexOf('/');
  return index === -1 ? normalized : normalized.slice(index + 1);
}

export function extensionOf(path: string): string {
  const base = baseName(path);
  const dot = base.lastIndexOf('.');
  if (dot <= 0 || dot === base.length - 1) return '';
  return base.slice(dot + 1).toLowerCase();
}

export function stemOf(path: string): string {
  const base = baseName(path);
  const ext = extensionOf(path);
  if (ext.length === 0) return base;
  return base.slice(0, base.length - ext.length - 1);
}

export function isImagePath(path: string): boolean {
  const ext = extensionOf(path);
  return ext === 'png' || ext === 'jpg' || ext === 'gif' || ext === 'webp';
}

export function isHiddenPath(path: string): boolean {
  return baseName(path).startsWith('.') && path.length > 1;
}
