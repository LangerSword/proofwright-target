export function urlExtension(url: string): string {
  const path = url.split(/[?#]/)[0];
  const base = path.slice(path.lastIndexOf('/') + 1);
  const dot = base.lastIndexOf('.');
  if (dot <= 0 || dot === base.length - 1) return '';
  return base.slice(dot + 1).toLowerCase();
}

export function hasUrlExtension(url: string, extension: string): boolean {
  return urlExtension(url) === extension.toLowerCase().replace(/^\./, '');
}

export function stripUrlExtension(url: string): string {
  const ext = urlExtension(url);
  if (ext.length === 0) return url;
  return url.slice(0, url.length - ext.length - 1);
}

export function isMediaUrl(url: string): boolean {
  return ['png', 'jpg', 'jpeg', 'gif', 'mp4'].includes(urlExtension(url));
}
