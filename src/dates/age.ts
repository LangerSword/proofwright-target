export function sameDayUTC(a: Date, b: Date): boolean {
  return (
    a.getUTCFullYear() === b.getUTCFullYear() &&
    a.getUTCMonth() === b.getUTCMonth() &&
    a.getUTCDate() === b.getUTCDate()
  );
}

export function ageOnDate(birth: Date, on: Date): number {
  let age = on.getUTCFullYear() - birth.getUTCFullYear();
  const beforeBirthday =
    on.getUTCMonth() < birth.getUTCMonth() ||
    (on.getUTCMonth() === birth.getUTCMonth() && on.getUTCDate() < birth.getUTCDate());
  if (beforeBirthday) age -= 1;
  return age;
}

export function isBirthday(birth: Date, on: Date): boolean {
  return birth.getUTCMonth() === on.getUTCMonth() && birth.getUTCDate() === on.getUTCDate();
}

export function nextBirthday(birth: Date, from: Date): Date {
  const year = from.getUTCFullYear();
  const candidate = new Date(Date.UTC(year, birth.getUTCMonth(), birth.getUTCDate()));
  if (candidate.getTime() < from.getTime()) {
    return new Date(Date.UTC(year + 1, birth.getUTCMonth(), birth.getUTCDate()));
  }
  return candidate;
}
