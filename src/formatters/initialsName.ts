export function initials(input: string): string {
  const parts = input.trim().split(/\s+/).filter((part) => part.length > 0);
  return parts.map((part) => part[0].toUpperCase()).join('');
}

export function abbreviateName(input: string, max = 2): string {
  const parts = input.trim().split(/\s+/).filter((part) => part.length > 0);
  if (parts.length === 0) {
    return '';
  }
  if (parts.length > max) {
    return `${parts.slice(0, max).join(' ')} et al.`;
  }
  return parts.join(' ');
}

export function nameGreeting(input: string): string {
  const parts = input.trim().split(/\s+/);
  if (parts.length === 0 || parts[0] === '') return 'Hello';
  return `Hello, ${parts[0]}`;
}

export function nameLengthTier(input: string): string {
  const length = input.trim().length;
  if (length === 0) return 'empty';
  if (length <= 3) return 'short';
  if (length <= 15) return 'normal';
  return 'long';
}
