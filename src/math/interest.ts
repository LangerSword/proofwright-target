export function compoundInterest(principal: number, ratePercent: number, years: number, periodsPerYear = 12): number {
  if (principal <= 0 || years <= 0) return principal;
  const rate = ratePercent / 100 / periodsPerYear;
  const periods = years * periodsPerYear;
  return Math.round(principal * (1 + rate) ** periods * 100) / 100;
}

export function simpleInterest(principal: number, ratePercent: number, years: number): number {
  if (principal <= 0 || years <= 0) return principal;
  return Math.round((principal + (principal * ratePercent * years) / 100) * 100) / 100;
}

export function effectiveAnnualRate(ratePercent: number, periodsPerYear: number): number {
  if (periodsPerYear <= 0) return 0;
  const rate = ratePercent / 100 / periodsPerYear;
  return Math.round(((1 + rate) ** periodsPerYear - 1) * 10000) / 100;
}

export function doublingYears(ratePercent: number): number | null {
  if (ratePercent <= 0) return null;
  return Math.round((72 / ratePercent) * 10) / 10;
}
