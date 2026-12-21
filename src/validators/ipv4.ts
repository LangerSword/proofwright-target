export function isValidIPv4(value: string): boolean {
  const parts = value.split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
}

export function ipv4ToInt(value: string): number | null {
  if (!isValidIPv4(value)) return null;
  const parts = value.split('.').map(Number);
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

export function isPrivateIPv4(value: string): boolean {
  const int = ipv4ToInt(value);
  if (int === null) return false;
  const first = int >>> 24;
  const second = (int >>> 16) & 255;
  return (
    first === 10 ||
    (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && second === 168)
  );
}

export function cidrContains(cidr: string, ip: string): boolean {
  const [network, prefixRaw] = cidr.split('/');
  const prefix = Number(prefixRaw);
  const net = ipv4ToInt(network);
  const addr = ipv4ToInt(ip);
  if (net === null || addr === null) return false;
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) return false;
  if (prefix === 0) return true;
  const mask = (0xffffffff << (32 - prefix)) >>> 0;
  return (net & mask) === (addr & mask);
}
