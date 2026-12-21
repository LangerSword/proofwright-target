const MACADDRESS_RE = /^([0-9A-F]{2}:){5}[0-9A-F]{2}$/;

export function isValidMacAddress(value: string): boolean {
  return MACADDRESS_RE.test(value) && value.length <= 17;
}

export function normalizeMacAddress(value: string): string {
  return value.trim().toUpperCase();
}

export function macAddressKind(value: string): string {
  if (!isValidMacAddress(value)) {
    return 'invalid';
  }
  const first = Number.parseInt(value.slice(0, 2), 16);
  return first % 2 === 0 ? 'unicast' : 'multicast';
}

export function macOui(value: string): string | null {
  if (!isValidMacAddress(value)) {
    return null;
  }
  return value.slice(0, 8).toLowerCase();
}

export function isMacAddressUsable(value: string, allowMulticast = false): boolean {
  const first = Number.parseInt(value.slice(0, 2), 16);
  if (!allowMulticast && first % 2 === 1) return false;
  return isValidMacAddress(value);
}
