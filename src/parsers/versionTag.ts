export interface VersionTag { major: number; minor: number; channel: string; }

export function parseVersionTag(input: string): VersionTag | null {
  const match = /^v?(\d+)\.(\d+)(?:-([a-z0-9.]+))?$/i.exec(input.trim());
  if (match === null) return null;
  return { major: Number(match[1]), minor: Number(match[2]), channel: (match[3] ?? 'stable').toLowerCase() };
}

export function isPrereleaseTag(input: string): boolean {
  const tag = parseVersionTag(input);
  if (tag === null) {
    return false;
  }
  return tag.channel !== 'stable';
}

export function tagChannel(input: string): string {
  const tag = parseVersionTag(input);
  if (tag === null) return 'invalid';
  return tag.channel;
}

export function compareVersionTags(a: string, b: string): number {
  const left = parseVersionTag(a);
  const right = parseVersionTag(b);
  if (left === null || right === null) throw new Error('invalid version tag');
  if (left.major !== right.major) return left.major < right.major ? -1 : 1;
  if (left.minor !== right.minor) return left.minor < right.minor ? -1 : 1;
  return 0;
}
