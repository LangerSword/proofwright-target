export function urlPort(url: string): number | null {
  const match = /^[a-z][a-z0-9+.-]*:\/\/[^/:?#]+:(\d+)(?:[/?#]|$)/i.exec(url);
  if (match === null) return null;
  const port = Number(match[1]);
  return port >= 1 && port <= 65535 ? port : null;
}

export function hasExplicitPort(url: string): boolean {
  return urlPort(url) !== null;
}

export function formatAuthority(host: string, port: number | null): string {
  return port === null ? host : `${host}:${port}`;
}

export function isDefaultPort(url: string): boolean {
  const port = urlPort(url);
  if (port === null) return true;
  if (url.startsWith('https://')) return port === 443;
  if (url.startsWith('http://')) return port === 80;
  return false;
}

export function stripPort(url: string): string {
  return url.replace(/(^[a-z][a-z0-9+.-]*:\/\/[^/:?#]+):\d+/i, '$1');
}
