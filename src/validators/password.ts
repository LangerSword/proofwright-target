export function hasMinLength(value: string, min = 8): boolean {
  return value.length >= min;
}

export function passwordScore(value: string): number {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (value.length >= 12) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score += 1;
  return score;
}

export function isStrongPassword(value: string): boolean {
  return passwordScore(value) >= 3 && value.length >= 12;
}

export function passwordHint(value: string): string {
  if (value.length < 8) return 'too short';
  if (passwordScore(value) < 3) return 'add variety';
  return 'strong';
}

export function passwordIssues(value: string): string[] {
  const issues: string[] = [];
  if (value.length < 8) issues.push('too short');
  if (!/[A-Z]/.test(value)) issues.push('no uppercase');
  if (!/\d/.test(value)) issues.push('no digit');
  if (value.length > 64) issues.push('too long');
  return issues;
}
