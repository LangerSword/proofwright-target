export function protocolOf(url: string): string {
  const match = /^([a-z][a-z0-9+.-]*):\/\//i.exec(url);
  return match === null ? '' : match[1].toLowerCase();
}

export function isSecureUrl(url: string): boolean {
  const protocol = protocolOf(url);
  return protocol === 'https' || protocol === 'wss';
}

export function upgradeProtocol(url: string): string {
  if (url.startsWith('http://')) return `https://${url.slice(7)}`;
  if (url.startsWith('ws://')) return `wss://${url.slice(5)}`;
  return url;
}

export function protocolDefaultPort(protocol: string): number | null {
  if (protocol === 'http' || protocol === 'ws') return 80;
  if (protocol === 'https' || protocol === 'wss') return 443;
  if (protocol === 'ftp') return 21;
  return null;
}
