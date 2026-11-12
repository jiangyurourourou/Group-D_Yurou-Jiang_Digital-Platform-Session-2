export function shuffledIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = indices[i];
    const b = indices[j];
    if (a !== undefined && b !== undefined) [indices[i], indices[j]] = [b, a];
  }
  if (length > 1 && indices.every((value, i) => value === i)) {
    const first = indices.shift();
    if (first !== undefined) indices.push(first);
  }
  return indices;
}

export function orderScore(order: number[]): number {
  return order.filter((value, position) => value === position).length;
}

export function matchCorrect(role: number, job: number): boolean {
  return role === job;
}