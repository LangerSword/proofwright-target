export function zip<A, B>(left: A[], right: B[]): Array<[A, B]> {
  const length = Math.min(left.length, right.length);
  const out: Array<[A, B]> = [];
  for (let i = 0; i < length; i += 1) out.push([left[i], right[i]]);
  return out;
}

export function zipLongest<A, B>(left: A[], right: B[], fill: A | B | null = null): Array<[A | B | null, A | B | null]> {
  const length = Math.max(left.length, right.length);
  const out: Array<[A | B | null, A | B | null]> = [];
  for (let i = 0; i < length; i += 1) {
    out.push([i < left.length ? left[i] : fill, i < right.length ? right[i] : fill]);
  }
  return out;
}

export function unzipPairs<A, B>(pairs: Array<[A, B]>): { left: A[]; right: B[] } {
  const left: A[] = [];
  const right: B[] = [];
  for (const [a, b] of pairs) {
    left.push(a);
    right.push(b);
  }
  return { left, right };
}

export function zipIsBalanced<A, B>(left: A[], right: B[]): boolean {
  return left.length === right.length && left.length > 0;
}
