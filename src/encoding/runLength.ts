export function runLengthEncode(input: string): string {
  if (input.length === 0) return '';
  let out = '';
  let current = input[0];
  let count = 1;
  for (let i = 1; i < input.length; i += 1) {
    if (input[i] === current) count += 1;
    else {
      out += `${current}${count}`;
      current = input[i];
      count = 1;
    }
  }
  return `${out}${current}${count}`;
}

export function runLengthDecode(input: string): string | null {
  let out = '';
  const matches = input.matchAll(/(.)(\d+)/g);
  for (const match of matches) {
    out += match[1].repeat(Number(match[2]));
  }
  return out.length > 0 ? out : null;
}

export function compressionRatio(input: string): number {
  if (input.length === 0) return 1;
  return Math.round((runLengthEncode(input).length / input.length) * 100) / 100;
}

export function isRunLengthCompact(input: string): boolean {
  return input.length > 0 && runLengthEncode(input).length < input.length;
}
