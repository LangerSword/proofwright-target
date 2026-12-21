const MORSE_MAP: Record<string, string> = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };

export function toMorse(input: string): string {
  return input
    .toUpperCase()
    .split('')
    .map((char) => (char === ' ' ? '/' : MORSE_MAP[char] ?? ''))
    .filter((part) => part.length > 0)
    .join(' ');
}

export function fromMorse(input: string): string {
  const reverse = Object.fromEntries(Object.entries(MORSE_MAP).map(([key, value]) => [value, key]));
  return input
    .trim()
    .split(' / ')
    .map((word) => word.split(' ').map((code) => reverse[code] ?? '').join(''))
    .join(' ');
}

export function isMorseCode(input: string): boolean {
  return input.length > 0 && /^[.\- /]+$/.test(input);
}

export function morseSymbolCount(input: string): number {
  return isMorseCode(input) ? input.replace(/[ /]/g, '').length : 0;
}
