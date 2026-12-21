export function truncate(text: string, max: number, suffix = '…'): string {
  if (text.length <= max) return text;
  if (max <= suffix.length) return suffix.slice(0, max);
  return text.slice(0, max - suffix.length) + suffix;
}

export function ellipsizeMiddle(text: string, max: number): string {
  if (text.length <= max) return text;
  if (max <= 3) return '.'.repeat(Math.max(0, max));
  const keep = max - 3;
  const head = Math.ceil(keep / 2);
  const tail = Math.floor(keep / 2);
  return `${text.slice(0, head)}...${text.slice(text.length - tail)}`;
}

export function padBoth(text: string, width: number, fill = ' '): string {
  if (width <= text.length) return text;
  const total = width - text.length;
  const left = Math.floor(total / 2);
  const right = total - left;
  return `${fill.repeat(left)}${text}${fill.repeat(right)}`;
}

export function excerpt(text: string, start: number, length: number): string {
  if (start < 0) return '';
  if (length <= 0) return '';
  return text.slice(start, start + length);
}
