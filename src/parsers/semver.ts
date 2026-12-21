export interface Semver {
  major: number;
  minor: number;
  patch: number;
}

export function parseSemver(input: string): Semver | null {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(input.trim());
  if (match === null) return null;
  return { major: Number(match[1]), minor: Number(match[2]), patch: Number(match[3]) };
}

export function compareSemver(a: string, b: string): number {
  const left = parseSemver(a);
  const right = parseSemver(b);
  if (left === null || right === null) throw new Error('invalid semver');
  if (left.major !== right.major) return left.major < right.major ? -1 : 1;
  if (left.minor !== right.minor) return left.minor < right.minor ? -1 : 1;
  if (left.patch !== right.patch) return left.patch < right.patch ? -1 : 1;
  return 0;
}

export function satisfiesMinVersion(current: string, minimum: string): boolean {
  return compareSemver(current, minimum) >= 0;
}

export function bumpMinor(input: string): string {
  const parsed = parseSemver(input);
  if (parsed === null) throw new Error('invalid semver');
  return `${parsed.major}.${parsed.minor + 1}.0`;
}
