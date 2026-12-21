export function celsiusToFahrenheit(celsius: number): number {
  return Math.round(((celsius * 9) / 5 + 32) * 100) / 100;
}

export function fahrenheitToCelsius(fahrenheit: number): number {
  return Math.round((((fahrenheit - 32) * 5) / 9) * 100) / 100;
}

export function formatTemperature(value: number, unit = 'C'): string {
  if (!Number.isFinite(value)) {
    throw new RangeError('value must be finite');
  }
  return `${value.toFixed(2)} ${unit}`;
}

export function temperatureBand(celsius: number): string {
  if (celsius < 0) return 'freezing';
  if (celsius <= 15) return 'cold';
  if (celsius <= 30) return 'mild';
  return 'hot';
}
