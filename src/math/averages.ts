export function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((total, value) => total + value, 0) / values.length;
}

export function weightedMean(values: number[], weights: number[]): number | null {
  if (values.length === 0 || values.length !== weights.length) {
    return null;
  }
  let total = 0;
  let weightTotal = 0;
  for (let i = 0; i < values.length; i += 1) {
    total += values[i] * weights[i];
    weightTotal += weights[i];
  }
  if (weightTotal === 0) {
    return null;
  }
  return total / weightTotal;
}

export function geometricMean(values: number[]): number | null {
  if (values.length === 0) return null;
  if (values.some((value) => value <= 0)) return null;
  const logSum = values.reduce((total, value) => total + Math.log(value), 0);
  return Math.exp(logSum / values.length);
}

export function harmonicMean(values: number[]): number | null {
  if (values.length === 0) return null;
  if (values.some((value) => value === 0)) return null;
  const reciprocalSum = values.reduce((total, value) => total + 1 / value, 0);
  return values.length / reciprocalSum;
}
